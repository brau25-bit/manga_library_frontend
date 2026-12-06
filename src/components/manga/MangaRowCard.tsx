import Image from "next/image";
import { Manga } from "@/types/manga";
import { Tag } from "@/components/ui/Tag";

interface MangaRowCardProps {
  manga: Manga;
  onSelect: (manga: Manga) => void;
}

/** Tarjeta cuadrada de la biblioteca: portada arriba y franja de datos abajo. */
export function MangaRowCard({ manga, onSelect }: MangaRowCardProps) {
  return (
    <article
      onClick={() => onSelect(manga)}
      className="panel-interactive aspect-square flex flex-col border-2 border-[var(--color-dark)] bg-[var(--color-surface-card)] cursor-pointer group overflow-hidden"
    >
      {/* Portada: ocupa el espacio que deja la franja inferior */}
      <div className="relative flex-1 min-h-0 bg-[var(--color-dark)] overflow-hidden border-b-2 border-[var(--color-dark)]">
        <Image
          src={manga.coverUrl}
          alt={manga.title}
          fill
          loading="lazy"
          className="object-cover object-top transition-transform duration-200 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
        />
        <div className="absolute top-2 left-2">
          <Tag variant={manga.status === "Ongoing" ? "reading" : "completed"}>{manga.status}</Tag>
        </div>
        {manga.totalChapters !== undefined && (
          <div className="absolute bottom-2 right-2 bg-[var(--color-primary)] text-[var(--color-paper-white)] font-mono text-[0.6rem] font-bold px-1.5 py-0.5">
            {manga.totalChapters} CH.
          </div>
        )}
      </div>

      {/* Datos */}
      <div className="flex flex-col gap-0.5 px-2.5 py-2">
        <h3
          className="text-xs sm:text-sm font-black uppercase tracking-tight truncate text-[var(--color-dark)] group-hover:text-[var(--color-primary)] transition-colors"
          style={{ fontFamily: "var(--font-display)" }}
          title={manga.title}
        >
          {manga.title}
        </h3>
        <div className="flex items-center justify-between gap-2 font-mono text-[0.55rem] sm:text-[0.6rem] text-[var(--color-muted)]">
          <span className="font-bold text-[var(--color-dark)] truncate">{manga.titleJp}</span>
          {manga.lastUpdated && manga.lastUpdated !== "—" && (
            <span className="shrink-0">{manga.lastUpdated}</span>
          )}
        </div>
      </div>
    </article>
  );
}
