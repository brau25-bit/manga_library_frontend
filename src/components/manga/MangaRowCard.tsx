import Image from "next/image";
import { Manga } from "@/types/manga";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";

interface MangaRowCardProps {
  manga: Manga;
  onSelect: (manga: Manga) => void;
}

export function MangaRowCard({ manga, onSelect }: MangaRowCardProps) {
  return (
    <article
      onClick={() => onSelect(manga)}
      className="panel-interactive flex flex-row items-stretch border-2 border-[var(--color-dark)] bg-[var(--color-surface-card)] cursor-pointer group p-3 sm:p-4 gap-4 sm:gap-6"
    >
      {/* Cover Image (Left column in row layout) */}
      <div className="relative w-24 sm:w-36 md:w-44 flex-shrink-0 self-start border border-[var(--color-dark)] bg-[var(--color-dark)] overflow-hidden" style={{ aspectRatio: "2/3" }}>
        <Image
          src={manga.coverUrl}
          alt={manga.title}
          fill
          loading="lazy"
          className="object-cover transition-transform duration-200 group-hover:scale-105"
          sizes="(max-width: 640px) 96px, 176px"
        />
        {/* Status Tag Overlay */}
        <div className="absolute top-2 left-2">
          <Tag variant={manga.status === "Ongoing" ? "reading" : "completed"}>
            {manga.status}
          </Tag>
        </div>
        {/* Index badge */}
        {manga.rating !== undefined && (
          <div className="absolute bottom-2 right-2 bg-[var(--color-dark)] text-[var(--color-paper-white)] font-mono text-[0.55rem] font-bold px-1.5 py-0.5">
            ★ {manga.rating}
          </div>
        )}
      </div>

      {/* Content Details (Right column in row layout) */}
      <div className="flex flex-col justify-between flex-1 min-w-0 gap-3 py-1">
        <div className="flex flex-col gap-1.5">
          {/* Header row: Manga title + Japanese title */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[var(--color-border)] pb-2">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 min-w-0">
              <h3
                className="text-base sm:text-xl font-black uppercase tracking-tight break-words text-[var(--color-dark)] group-hover:text-[var(--color-primary)] transition-colors"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {manga.title}
              </h3>
              <span
                className="text-sm font-bold text-[var(--color-muted)] font-jp"
              >
                {manga.titleJp}
              </span>
            </div>
            {manga.totalChapters !== undefined && (
              <span className="technical-label text-[0.6rem] text-[var(--color-primary)] font-bold">
                {manga.totalChapters} CHAPTERS CATALOGED
              </span>
            )}
          </div>

          {/* Metadata details */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[var(--color-muted)]">
            <span>
              AUTHOR: <strong className="text-[var(--color-dark)]">{manga.author}</strong>
            </span>
            <span>•</span>
            <span>
              UPDATED: <strong className="text-[var(--color-dark)]">{manga.lastUpdated}</strong>
            </span>
          </div>

          {/* Synopsis preview */}
          <p className="text-xs sm:text-sm text-[var(--color-muted)] line-clamp-2 leading-relaxed font-medium">
            {manga.synopsis}
          </p>
        </div>

        {/* Footer row inside Row Card: Genres + CTA Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[var(--color-border)]">
          <div className="flex flex-wrap gap-1.5">
            {manga.genres.map((genre) => (
              <Tag key={genre} variant="default">
                {genre}
              </Tag>
            ))}
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(manga);
            }}
            className="w-full sm:w-auto"
          >
            VIEW CHAPTERS →
          </Button>
        </div>
      </div>
    </article>
  );
}
