"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { errorMessage } from "@/lib/api/client";
import { getChapters, getSeries } from "@/lib/api/library";
import { requestDownload, SearchResult, SeriesDetail, Source } from "@/lib/api/scraping";

export type DownloadStatus = "queuing" | "downloading" | "completed" | "stalled" | "failed";

export interface DownloadJob {
  id: string;
  title: string;
  total: number;
  done: number;
  status: DownloadStatus;
  error?: string;
  /** Último momento en que cambió el progreso (ms). */
  lastChange: number;
}

const STORAGE_KEY = "manga-library:downloads";
const POLL_MS = 6_000;
/** Sin avance durante este tiempo → "stalled" (p. ej. capítulos que terminaron en la DLQ). */
const STALL_MS = 3 * 60_000;

const isActive = (job: DownloadJob) => job.status === "downloading" || job.status === "stalled";

/**
 * Encola descargas y sigue su progreso consultando la biblioteca: un capítulo
 * aparece en webDownloads solo cuando todas sus páginas ya están en disco.
 */
export function useDownloads(onCompleted: () => void) {
  const [jobs, setJobs] = useState<DownloadJob[]>([]);
  // No persistir hasta aplicar lo restaurado: si no, el primer guardado (jobs = [])
  // borra localStorage antes de leerlo (React ejecuta los efectos dos veces en dev).
  const [hydrated, setHydrated] = useState(false);
  const onCompletedRef = useRef(onCompleted);

  useEffect(() => {
    onCompletedRef.current = onCompleted;
  }, [onCompleted]);

  // Restaurar al montar (localStorage no existe en el render del servidor).
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as DownloadJob[];
      // Una petición "queuing" no sobrevive a la recarga: su resultado se perdió.
      const restored = saved.map((j) =>
        j.status === "queuing" ? { ...j, status: "downloading" as const, lastChange: Date.now() } : j
      );
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restaurar estado persistido
      setJobs(restored);
    } catch {
      /* almacenamiento corrupto: se ignora */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
  }, [jobs, hydrated]);

  const patch = (id: string, changes: Partial<DownloadJob>) =>
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, ...changes } : j)));

  const startDownload = useCallback(
    async (pick: SearchResult, detail: SeriesDetail, source: Source) => {
      const id = crypto.randomUUID();
      setJobs((prev) => [
        {
          id,
          title: pick.title,
          total: detail.chapters.length,
          done: 0,
          status: "queuing",
          lastChange: Date.now(),
        },
        ...prev,
      ]);
      try {
        await requestDownload(pick, detail, detail.chapters, source);
        patch(id, { status: "downloading", lastChange: Date.now() });
      } catch (err) {
        // Los capítulos anteriores al fallo ya quedaron encolados: se sigue el progreso igual.
        patch(id, { status: "stalled", error: errorMessage(err), lastChange: Date.now() });
        throw err;
      }
    },
    []
  );

  const dismiss = useCallback((id: string) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
  }, []);

  // Ref con los jobs actuales para el intervalo, sin reiniciarlo en cada cambio.
  const jobsRef = useRef(jobs);
  useEffect(() => {
    jobsRef.current = jobs;
  }, [jobs]);

  const hasActive = jobs.some(isActive);

  useEffect(() => {
    if (!hasActive) return;

    const tick = async () => {
      try {
        const series = await getSeries();
        const byTitle = new Map(series.map((s) => [s.title.toLowerCase(), s.id]));
        const current = jobsRef.current.filter(isActive);
        let completed = false;

        for (const job of current) {
          const serieId = byTitle.get(job.title.toLowerCase());
          const done = serieId ? (await getChapters(serieId)).length : 0;
          const now = Date.now();

          if (done >= job.total && job.total > 0) {
            patch(job.id, { done, status: "completed", error: undefined, lastChange: now });
            completed = true;
          } else if (done !== job.done) {
            patch(job.id, { done, status: "downloading", lastChange: now });
          } else if (job.status === "downloading" && now - job.lastChange > STALL_MS) {
            patch(job.id, { status: "stalled" });
          }
        }
        if (completed) onCompletedRef.current();
      } catch {
        /* error transitorio (429, red): se reintenta en el siguiente ciclo */
      }
    };

    tick();
    const timer = setInterval(tick, POLL_MS);
    return () => clearInterval(timer);
  }, [hasActive]);

  return { jobs, startDownload, dismiss };
}
