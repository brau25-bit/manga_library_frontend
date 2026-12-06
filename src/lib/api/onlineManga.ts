/** Serie en línea reconstruida desde la URL: el detalle no trae título ni portada. */
import type { Manga } from "@/types/manga";
import { ApiRequestError } from "./client";
import { onlineToManga } from "./adapters";
import { getSeriesDetail, Source, SOURCES } from "./scraping";

export function readOnlineParams(params: URLSearchParams) {
  const url = params.get("url");
  const source = (params.get("source") ?? SOURCES[0]) as Source;
  if (!url || !SOURCES.includes(source)) throw new ApiRequestError(400, "Invalid link");
  return { url, source, title: params.get("title") ?? url, cover: params.get("cover") || null };
}

export async function loadOnlineManga(params: URLSearchParams): Promise<Manga> {
  const { url, source, title, cover } = readOnlineParams(params);
  const detail = await getSeriesDetail(url, source);
  return onlineToManga(
    { series_url: url, title, cover, number: 0, latest_chapter: "", published_at: "" },
    detail,
    source
  );
}
