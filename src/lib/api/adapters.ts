/** Convierte los modelos del API a los tipos que usan los componentes de UI. */
import type { Chapter, Manga } from "@/types/manga";
import type { Capitulo, Serie } from "./library";
import type { SearchResult, SeriesDetail } from "./scraping";

export const COVER_PLACEHOLDER = "/cover-placeholder.svg";

const day = (iso: string | null | undefined) => (iso ? iso.slice(0, 10) : "—");

export function serieToManga(serie: Serie, chapters: Chapter[] = []): Manga {
  return {
    id: serie.id,
    slug: serie.id,
    origin: "library",
    source: serie.source,
    title: serie.title,
    titleJp: serie.source.toUpperCase(),
    author: "—",
    artist: "—",
    coverUrl: serie.cover || COVER_PLACEHOLDER,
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

/** Serie leída en línea: el id de cada capítulo es su chapter_url. */
export function onlineToManga(pick: SearchResult, detail: SeriesDetail, source: string): Manga {
  const chapters: Chapter[] = detail.chapters.map((c, i) => {
    const num = Number(c.chapter.match(/\d+(\.\d+)?/)?.[0]);
    return {
      id: c.chapter_url,
      number: Number.isFinite(num) ? num : detail.chapters.length - i,
      title: c.chapter.trim(),
      releaseDate: c.chapter_release_date.trim(),
      pages: [],
    };
  });
  const status = detail.post_content["Status"];
  return {
    id: pick.series_url,
    slug: pick.series_url,
    origin: "online",
    source,
    title: pick.title,
    titleJp: `${source.toUpperCase()} · ONLINE`,
    author: "—",
    artist: "—",
    coverUrl: pick.cover || COVER_PLACEHOLDER,
    status: status ?? "Online",
    synopsis: `Lectura en línea desde ${source}. Release: ${detail.post_content["Release"] ?? "—"}.`,
    genres: [],
    totalChapters: chapters.length,
    lastUpdated: pick.published_at.trim(),
    chapters,
  };
}
