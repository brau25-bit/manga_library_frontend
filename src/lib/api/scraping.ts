/** Cliente de webScrapping vía gateway: /api/v1/scraping/* (todas las rutas son POST JSON). */
import { ApiRequestError, apiFetch } from "./client";

export type Source = "manhwa18";
export const SOURCES: Source[] = ["manhwa18"];

export type SearchResult = {
  number: number;
  title: string;
  cover: string | null;
  latest_chapter: string;
  published_at: string;
  series_url: string;
};

export type ChapterSummary = {
  chapter: string;
  chapter_release_date: string;
  chapter_url: string;
};

export type ChapterImages = {
  chapter: number;
  manga_chapter: { page_number: number; image: string }[];
};

export type SeriesDetail = {
  post_content: Record<string, string>;
  chapters: ChapterSummary[];
};

const post = <T>(path: string, body: unknown, signal?: AbortSignal) =>
  apiFetch<T>(`/scraping${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });

// Caché en memoria: el gateway permite ~10 peticiones / 5 min para todo /scraping.
const searchCache = new Map<string, SearchResult[]>();
const detailCache = new Map<string, SeriesDetail>();
const chapterCache = new Map<string, string[]>();

export async function searchSeries(name: string, source: Source = "manhwa18"): Promise<SearchResult[]> {
  const key = `${source}:${name.trim().toLowerCase()}`;
  const cached = searchCache.get(key);
  if (cached) return cached;
  try {
    const results = await post<SearchResult[]>("/manga/search", { series_name: name.trim(), source });
    searchCache.set(key, results);
    return results;
  } catch (err) {
    // Sin resultados el API responde 500 not-parsed en lugar de [].
    if (err instanceof ApiRequestError && err.code === "not-parsed") {
      searchCache.set(key, []);
      return [];
    }
    throw err;
  }
}

export async function getSeriesDetail(seriesUrl: string, source: Source = "manhwa18"): Promise<SeriesDetail> {
  const cached = detailCache.get(seriesUrl);
  if (cached) return cached;
  // Barra final obligatoria: sin ella el servicio redirige a una URL sin prefijo.
  const detail = await post<SeriesDetail>("/manga/", { series_url: seriesUrl, source });
  detailCache.set(seriesUrl, detail);
  return detail;
}

/** URLs de las páginas de un capítulo para leerlo en línea (imágenes externas del sitio). */
export async function getChapterPages(chapterUrl: string, source: Source = "manhwa18"): Promise<string[]> {
  const cached = chapterCache.get(chapterUrl);
  if (cached) return cached;
  const data = await post<ChapterImages>("/manga/chapter", { chapter_url: chapterUrl, source });
  const pages = [...data.manga_chapter].sort((a, b) => a.page_number - b.page_number).map((p) => p.image);
  chapterCache.set(chapterUrl, pages);
  return pages;
}

/** Encola la descarga. Síncrona y lenta (scrapea cada capítulo antes de responder). */
export function requestDownload(
  pick: SearchResult,
  detail: SeriesDetail,
  chapters: ChapterSummary[] = detail.chapters,
  source: Source = "manhwa18",
): Promise<string> {
  return post<string>("/manga/download", {
    id: crypto.randomUUID(), // obligatorio pero ignorado por el servidor
    source,
    series: {
      title: pick.title,
      cover: pick.cover ?? "",
      url: pick.series_url,
      release: detail.post_content["Release"] ?? "",
      status: detail.post_content["Status"] ?? "",
    },
    chapters: chapters.map((c) => ({
      chapter: c.chapter,
      chapter_release_date: c.chapter_release_date,
      chapter_url: c.chapter_url,
    })),
  });
}
