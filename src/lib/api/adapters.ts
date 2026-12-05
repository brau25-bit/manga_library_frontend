/** Convierte los modelos del API a los tipos que usan los componentes de UI. */
import type { Chapter, Manga } from "@/types/manga";
import type { Capitulo, Serie } from "./library";

export const COVER_PLACEHOLDER = "/cover-placeholder.svg";

const day = (iso: string | null | undefined) => (iso ? iso.slice(0, 10) : "—");

export function serieToManga(serie: Serie, chapters: Chapter[] = []): Manga {
  return {
    id: serie.id,
    slug: serie.id,
    title: serie.title,
    titleJp: serie.source.toUpperCase(),
    author: "—",
    artist: "—",
    coverUrl: serie.cover ?? COVER_PLACEHOLDER,
    status: serie.status ?? "Downloaded",
    synopsis: `Serie descargada desde ${serie.source}.`,
    genres: [],
    totalChapters: chapters.length || undefined,
    lastUpdated: day(serie.update_at),
    chapters,
  };
}

export function capituloToChapter(cap: Capitulo): Chapter {
  return {
    id: cap.id,
    number: cap.chapter_number,
    title: `Chapter ${cap.chapter_number}`,
    releaseDate: day(cap.created),
    pages: [],
  };
}
