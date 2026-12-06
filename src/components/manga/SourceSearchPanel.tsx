"use client";

import { FormEvent, useEffect, useState } from "react";
import Image from "next/image";
import { errorMessage } from "@/lib/api/client";
import { COVER_PLACEHOLDER } from "@/lib/api/adapters";
import {
  SOURCES,
  Source,
  SearchResult,
  SeriesDetail,
  getSeriesDetail,
  searchSeries,
} from "@/lib/api/scraping";

interface SourceSearchPanelProps {
  /** Títulos ya presentes en la biblioteca (en minúsculas). */
  libraryTitles: Set<string>;
  /** Títulos (en minúsculas) con una descarga en curso. */
  activeDownloadTitles: Set<string>;
  /** Encola la descarga; el progreso lo muestra el panel de descargas. */
  onDownload: (pick: SearchResult, detail: SeriesDetail, source: Source) => Promise<void>;
  /** Abre la serie para leerla en línea sin descargarla. */
  onReadOnline: (pick: SearchResult, detail: SeriesDetail, source: Source) => void;
}

// El panel se desmonta al abrir una serie: conserva la búsqueda para cuando el usuario vuelva.
const session: {
  query: string;
  source: Source;
  results: SearchResult[] | null;
  picked: SearchResult | null;
  detail: SeriesDetail | null;
} = { query: "", source: SOURCES[0], results: null, picked: null, detail: null };

type Busy = "search" | "detail" | null;

export function SourceSearchPanel({
  libraryTitles,
  activeDownloadTitles,
  onDownload,
  onReadOnline,
}: SourceSearchPanelProps) {
  const [query, setQuery] = useState(session.query);
  const [source, setSource] = useState<Source>(session.source);
  const [results, setResults] = useState<SearchResult[] | null>(session.results);
  const [picked, setPicked] = useState<SearchResult | null>(session.picked);
  const [detail, setDetail] = useState<SeriesDetail | null>(session.detail);

  useEffect(() => {
    Object.assign(session, { query, source, results, picked, detail });
  }, [query, source, results, picked, detail]);
  const [busy, setBusy] = useState<Busy>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Solo busca al enviar: cada tecla gastaría el rate limit del gateway.
  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim() || busy) return;
    setBusy("search");
    setError(null);
    setNotice(null);
    setPicked(null);
    setDetail(null);
    try {
      setResults(await searchSeries(query, source));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(null);
    }
  };

  const handlePick = async (result: SearchResult) => {
    if (busy) return;
    setPicked(result);
    setDetail(null);
    setBusy("detail");
    setError(null);
    setNotice(null);
    try {
      setDetail(await getSeriesDetail(result.series_url, source));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(null);
    }
  };

  // No bloquea el panel: /download tarda minutos y el progreso se ve en DOWNLOADS.
  const handleDownload = () => {
    if (!picked || !detail || busy) return;
    setError(null);
    setNotice(`"${picked.title}" added to downloads. Track its progress in the DOWNLOADS panel.`);
    onDownload(picked, detail, source).catch((err) => setError(errorMessage(err)));
  };

  const alreadyInLibrary = picked ? libraryTitles.has(picked.title.toLowerCase()) : false;
  const isDownloading = picked ? activeDownloadTitles.has(picked.title.toLowerCase()) : false;

  return (
    <div className="panel-editorial p-6 sm:p-8 bg-[var(--color-surface)] border-2 border-[var(--color-dark)] flex flex-col gap-5">
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 bg-[var(--color-primary)]" />
        <span className="technical-label text-[var(--color-primary)] font-bold">
          SOURCE SEARCH // ソース検索
        </span>
      </div>

      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2">
        <select
          value={source}
          onChange={(e) => setSource(e.target.value as Source)}
          className="bg-[var(--color-surface-card)] text-[var(--color-dark)] font-mono text-xs uppercase px-3 py-3 border-2 border-[var(--color-dark)] rounded-none"
        >
          {SOURCES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="SERIES NAME..."
          className="flex-1 bg-[var(--color-surface-card)] text-[var(--color-dark)] font-mono text-xs sm:text-sm uppercase px-4 py-3 border-2 border-[var(--color-dark)] focus:border-[var(--color-primary)] focus:outline-none rounded-none placeholder:text-[var(--color-muted)]"
        />
        <button
          type="submit"
          disabled={!query.trim() || busy !== null}
          className="bg-[var(--color-dark)] text-[var(--color-paper-white)] font-mono text-xs font-bold uppercase px-5 py-3 border-2 border-[var(--color-dark)] hover:bg-[var(--color-primary)] disabled:opacity-50 cursor-pointer"
        >
          {busy === "search" ? "SEARCHING…" : "SEARCH"}
        </button>
      </form>

      <p className="text-[0.65rem] font-mono text-[var(--color-muted)]">
        Rate limit: ~10 requests every 5 minutes. Results are cached during the session.
      </p>

      {error && <p className="font-mono text-xs font-bold text-[var(--color-primary)]">ERROR: {error}</p>}
      {notice && <p className="font-mono text-xs font-bold text-[var(--color-dark)]">✓ {notice}</p>}

      {results && results.length === 0 && (
        <p className="font-mono text-xs text-[var(--color-muted)]">[ 0 RESULTS ]</p>
      )}

      {results && results.length > 0 && (
        <ul className="flex flex-col gap-2">
          {results.map((r) => {
            const active = picked?.series_url === r.series_url;
            return (
              <li key={r.series_url}>
                <button
                  onClick={() => handlePick(r)}
                  disabled={busy !== null}
                  className={`w-full flex items-center gap-4 p-2 text-left border-2 cursor-pointer disabled:cursor-wait ${
                    active
                      ? "border-[var(--color-primary)] bg-[var(--color-surface-card)]"
                      : "border-[var(--color-border)] hover:border-[var(--color-dark)]"
                  }`}
                >
                  <div className="relative w-12 h-16 shrink-0 bg-[var(--color-dark)]">
                    <Image src={r.cover ?? COVER_PLACEHOLDER} alt={r.title} fill className="object-cover" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <strong className="text-sm uppercase truncate text-[var(--color-dark)]">{r.title}</strong>
                    <span className="font-mono text-[0.65rem] text-[var(--color-muted)]">
                      {r.latest_chapter.trim()} · {r.published_at.trim()}
                    </span>
                  </div>
                  {libraryTitles.has(r.title.toLowerCase()) && (
                    <span className="ml-auto font-mono text-[0.6rem] font-bold text-[var(--color-primary)]">
                      IN LIBRARY
                    </span>
                  )}
                </button>

                {active && (
                  <div className="border-2 border-t-0 border-[var(--color-primary)] p-4 flex flex-col gap-3">
                    {busy === "detail" && <span className="font-mono text-xs">LOADING DETAIL…</span>}
                    {detail && (
                      <>
                        <div className="font-mono text-xs flex flex-wrap gap-x-6 gap-y-1">
                          {Object.entries(detail.post_content).map(([k, v]) => (
                            <span key={k}>
                              {k.toUpperCase()}: <strong>{v}</strong>
                            </span>
                          ))}
                          <span>
                            CHAPTERS: <strong>{detail.chapters.length}</strong>
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            onClick={() => onReadOnline(r, detail, source)}
                            disabled={busy !== null || detail.chapters.length === 0}
                            className="bg-[var(--color-dark)] text-[var(--color-paper-white)] font-mono text-xs font-bold uppercase px-4 py-2 border-2 border-[var(--color-dark)] hover:bg-[var(--color-primary)] disabled:opacity-50 cursor-pointer"
                          >
                            READ ONLINE →
                          </button>
                        {isDownloading ? (
                          <p className="font-mono text-[0.65rem] text-[var(--color-muted)]">
                            Download in progress. See the DOWNLOADS panel.
                          </p>
                        ) : alreadyInLibrary ? (
                          <p className="font-mono text-[0.65rem] text-[var(--color-muted)]">
                            This series is already in your library. Re-downloading is not supported by the
                            backend yet.
                          </p>
                        ) : (
                          <button
                            onClick={handleDownload}
                            disabled={busy !== null || detail.chapters.length === 0}
                            className="bg-[var(--color-primary)] text-[var(--color-paper-white)] font-mono text-xs font-bold uppercase px-4 py-2 border-2 border-[var(--color-dark)] disabled:opacity-50 cursor-pointer"
                          >
                            {`DOWNLOAD ALL ${detail.chapters.length} CHAPTERS`}
                          </button>
                        )}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
