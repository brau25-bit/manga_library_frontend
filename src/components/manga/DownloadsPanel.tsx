"use client";

import type { DownloadJob, DownloadStatus } from "@/lib/useDownloads";

const STATUS_LABEL: Record<DownloadStatus, string> = {
  queuing: "QUEUING",
  downloading: "DOWNLOADING",
  completed: "COMPLETED",
  stalled: "STALLED",
  failed: "FAILED",
};

const STATUS_HINT: Partial<Record<DownloadStatus, string>> = {
  queuing: "Scraping every chapter before queuing. This can take minutes.",
  stalled: "No progress for a while. Some chapters may have failed (check the worker DLQ).",
};

interface DownloadsPanelProps {
  jobs: DownloadJob[];
  onDismiss: (id: string) => void;
}

export function DownloadsPanel({ jobs, onDismiss }: DownloadsPanelProps) {
  if (jobs.length === 0) return null;

  return (
    <div className="panel-editorial p-6 sm:p-8 bg-[var(--color-surface)] border-2 border-[var(--color-dark)] flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 bg-[var(--color-primary)]" />
        <span className="technical-label text-[var(--color-primary)] font-bold">
          DOWNLOADS // ダウンロード
        </span>
      </div>

      <ul className="flex flex-col gap-3">
        {jobs.map((job) => {
          const pct = job.total > 0 ? Math.min(100, Math.round((job.done / job.total) * 100)) : 0;
          const finished = job.status === "completed" || job.status === "failed";
          return (
            <li key={job.id} className="border-2 border-[var(--color-border)] p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-3">
                <strong className="text-sm uppercase truncate text-[var(--color-dark)]">{job.title}</strong>
                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`font-mono text-[0.6rem] font-bold px-1.5 py-0.5 ${
                      job.status === "completed"
                        ? "bg-[var(--color-dark)] text-[var(--color-paper-white)]"
                        : job.status === "stalled" || job.status === "failed"
                          ? "bg-[var(--color-primary)] text-[var(--color-paper-white)]"
                          : "border border-[var(--color-dark)] text-[var(--color-dark)]"
                    }`}
                  >
                    {STATUS_LABEL[job.status]}
                  </span>
                  <button
                    onClick={() => onDismiss(job.id)}
                    disabled={job.status === "queuing"}
                    title={finished ? "Dismiss" : "Stop tracking"}
                    className="font-mono text-xs font-bold text-[var(--color-muted)] hover:text-[var(--color-primary)] disabled:opacity-30 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div
                className="h-2 w-full bg-[var(--color-surface-card)] border border-[var(--color-dark)]"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={job.total}
                aria-valuenow={job.done}
              >
                <div
                  className={`h-full transition-[width] duration-500 ${
                    job.status === "queuing" ? "bg-[var(--color-muted)] animate-pulse" : "bg-[var(--color-primary)]"
                  }`}
                  style={{ width: job.status === "queuing" ? "100%" : `${pct}%` }}
                />
              </div>

              <div className="flex flex-wrap justify-between gap-2 font-mono text-[0.65rem] text-[var(--color-muted)]">
                <span>
                  {job.done} / {job.total} CHAPTERS · {pct}%
                </span>
                {(job.error || STATUS_HINT[job.status]) && (
                  <span className={job.error ? "text-[var(--color-primary)]" : undefined}>
                    {job.error ?? STATUS_HINT[job.status]}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
