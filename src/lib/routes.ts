/** URLs de la app. Las series en línea van por query string: su id es una URL externa. */
import type { SearchResult, Source } from "@/lib/api/scraping";

export const routes = {
  home: (q?: string) => (q ? `/?q=${encodeURIComponent(q)}` : "/"),
  manga: (serieId: string) => `/manga/${serieId}`,
  chapter: (serieId: string, chapterId: string) => `/manga/${serieId}/${chapterId}`,
  online: (pick: Pick<SearchResult, "series_url" | "title" | "cover">, source: Source) =>
    `/online?${new URLSearchParams({
      url: pick.series_url,
      title: pick.title,
      cover: pick.cover ?? "",
      source,
    })}`,
  onlineRead: (params: URLSearchParams, chapterUrl: string) => {
    const next = new URLSearchParams(params);
    next.set("chapter", chapterUrl);
    return `/online/read?${next}`;
  },
  onlineDetail: (params: URLSearchParams) => {
    const next = new URLSearchParams(params);
    next.delete("chapter");
    return `/online?${next}`;
  },
};
