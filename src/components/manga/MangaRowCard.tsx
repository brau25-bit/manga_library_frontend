import Image from "next/image";
import { Manga } from "@/types/manga";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";

interface MangaRowCardProps {
  manga: Manga;
  onSelect: (manga: Manga) => void;
}

const hasValue = (v?: string) => Boolean(v && v !== "—");

export function MangaRowCard({ manga, onSelect }: MangaRowCardProps) {
  // La biblioteca no trae sinopsis real: el adaptador pone un texto genérico que no vale la pena mostrar.
  const showSynopsis = manga.origin !== "library" && hasValue(manga.synopsis);

  return (
    <article
      onClick={() => onSelect(manga)}
      className="panel-interactive flex flex-row items-center border-2 border-[var(--color-dark)] bg-[var(--color-surface-card)] cursor-pointer group p-3 gap-4"
    >
      {/* Cover */}
      <div
        className="relative w-16 sm:w-20 flex-shrink-0 border border-[var(--color-dark)] bg-[var(--color-dark)] overflow-hidden"
        style={{ aspectRatio: "2/3" }}
      >
        <Image
          src={manga.coverUrl}
          alt={manga.title}
          fill
          loading="lazy"
          className="object-cover transition-transform duration-200 group-hover:scale-105"
          sizes="80px"
        />
      </div>

      {/* Details */}
      <div className="flex flex-col flex-1 min-w-0 gap-1.5">
        <h3
          className="text-base sm:text-lg font-black uppercase tracking-tight truncate text-[var(--color-dark)] group-hover:text-[var(--color-primary)] transition-colors"
          style={{ fontFamily: "var(--font-display)" }}
          title={manga.title}
        >
          {manga.title}
        </h3>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.65rem] sm:text-xs text-[var(--color-muted)]">
          <span className="font-bold text-[var(--color-dark)] font-jp">{manga.titleJp}</span>
          <Tag variant={manga.status === "Ongoing" ? "reading" : "completed"}>{manga.status}</Tag>
          {hasValue(manga.lastUpdated) && <span>UPDATED: {manga.lastUpdated}</span>}
          {hasValue(manga.author) && (
            <span>
              AUTHOR: <strong className="text-[var(--color-dark)]">{manga.author}</strong>
            </span>
          )}
          {manga.totalChapters !== undefined && (
            <span className="font-bold text-[var(--color-primary)]">{manga.totalChapters} CH.</span>
          )}
          {manga.rating !== undefined && <span>★ {manga.rating}</span>}
        </div>

        {showSynopsis && (
          <p className="hidden sm:block text-xs text-[var(--color-muted)] line-clamp-1 font-medium">
            {manga.synopsis}
          </p>
        )}

        {manga.genres.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {manga.genres.map((genre) => (
              <Tag key={genre} variant="default">
                {genre}
              </Tag>
            ))}
          </div>
        )}
      </div>

      {/* CTA: en móvil toda la tarjeta es el enlace */}
      <Button
        variant="secondary"
        size="sm"
        onClick={(e) => {
          e.stopPropagation();
          onSelect(manga);
        }}
        className="hidden sm:inline-flex flex-shrink-0"
      >
        VIEW CHAPTERS →
      </Button>
    </article>
  );
}
