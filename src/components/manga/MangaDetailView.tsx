import Image from "next/image";
import { Manga, Chapter } from "@/types/manga";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";

interface MangaDetailViewProps {
  manga: Manga;
  onBack: () => void;
  onSelectChapter: (chapter: Chapter) => void;
}

export function MangaDetailView({
  manga,
  onBack,
  onSelectChapter,
}: MangaDetailViewProps) {
  return (
    <div className="mx-auto max-w-5xl px-4 md:px-6 py-8 flex flex-col gap-8">
      {/* Top Breadcrumb Navigation */}
      <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--color-dark)] hover:text-[var(--color-primary)] transition-colors cursor-pointer"
        >
          ← BACK TO SEARCH CATALOG
        </button>
        <span className="technical-label text-[0.6rem]">
          MANGA_ID // {manga.id.toUpperCase()}
        </span>
      </div>

      {/* Editorial Manga Hero Header */}
      <div className="panel-editorial border-2 border-[var(--color-dark)] p-4 sm:p-6 bg-[var(--color-surface-card)] grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Manga Cover Artwork */}
        <div className="md:col-span-4 relative w-full border-2 border-[var(--color-dark)] bg-[var(--color-dark)] overflow-hidden" style={{ aspectRatio: "2/3" }}>
          <Image
            src={manga.coverUrl}
            alt={manga.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 320px"
          />
          <div className="absolute top-3 left-3">
            <Tag variant={manga.status === "Ongoing" ? "reading" : "completed"}>
              {manga.status}
            </Tag>
          </div>
        </div>

        {/* Manga Meta & Description (8 cols) */}
        <div className="md:col-span-8 flex flex-col gap-5 justify-between h-full">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              {manga.rating !== undefined && (
                <span className="bg-[var(--color-primary)] text-[var(--color-paper-white)] font-mono text-[0.65rem] font-bold uppercase px-2 py-0.5">
                  RATING ★ {manga.rating}
                </span>
              )}
              <span className="technical-label text-[var(--color-muted)]">
                UPDATED: {manga.lastUpdated}
              </span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[var(--color-dark)] leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {manga.title}
            </h1>

            <span
              className="text-lg font-bold text-[var(--color-primary)] font-jp"
            >
              {manga.titleJp}
            </span>

            <div className="flex flex-wrap gap-2 pt-2">
              {manga.genres.map((g) => (
                <Tag key={g} variant="default">
                  {g}
                </Tag>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-[var(--color-border)] pt-4">
            <h2 className="technical-label font-bold text-[var(--color-dark)]">
              SYNOPSIS // 概要
            </h2>
            <p className="text-sm text-[var(--color-muted)] leading-relaxed font-medium">
              {manga.synopsis}
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t border-[var(--color-border)] font-mono text-xs">
            <div>
              <span className="technical-label block text-[0.55rem]">AUTHOR</span>
              <strong className="text-[var(--color-dark)]">{manga.author}</strong>
            </div>
            <div>
              <span className="technical-label block text-[0.55rem]">ARTIST</span>
              <strong className="text-[var(--color-dark)]">{manga.artist}</strong>
            </div>
            <div>
              <span className="technical-label block text-[0.55rem]">TOTAL CHAPTERS</span>
              <strong className="text-[var(--color-primary)]">{manga.chapters.length} CHAPTERS</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Chapter List Section (Requirements: dentro de cada manga mostrara los capitulos de la serie) */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between border-b-2 border-[var(--color-dark)] pb-3">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-[var(--color-primary)]" />
            <h2
              className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[var(--color-dark)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              AVAILABLE CHAPTERS ({manga.chapters.length})
            </h2>
          </div>
          <span className="technical-label">SORT: NEWEST FIRST</span>
        </div>

        {/* Chapters List Table / Rows */}
        <div className="flex flex-col gap-2">
          {manga.chapters.map((chapter) => (
            <div
              key={chapter.id}
              onClick={() => onSelectChapter(chapter)}
              className="panel-interactive p-4 border border-[var(--color-dark)] bg-[var(--color-surface-card)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer group hover:bg-[var(--color-surface)]"
            >
              {/* Chapter Info */}
              <div className="flex items-center gap-4">
                <span
                  className="bg-[var(--color-dark)] text-[var(--color-paper-white)] group-hover:bg-[var(--color-primary)] font-mono text-xs font-black px-2.5 py-1 transition-colors"
                >
                  CH. {chapter.number < 10 ? `0${chapter.number}` : chapter.number}
                </span>

                <div className="flex flex-col gap-0.5">
                  <h3
                    className="font-bold text-sm text-[var(--color-dark)] group-hover:text-[var(--color-primary)] transition-colors uppercase tracking-wide"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {chapter.title}
                  </h3>
                  <div className="flex items-center gap-3 font-mono text-[0.65rem] text-[var(--color-muted)]">
                    <span>RELEASE: {chapter.releaseDate}</span>
                    <span>•</span>
                    <span>PAGES: {chapter.pagesCount ?? "—"}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <Button
                variant="outline"
                size="sm"
                className="self-end sm:self-auto group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-paper-white)] group-hover:border-[var(--color-primary)]"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectChapter(chapter);
                }}
              >
                READ CHAPTER →
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
