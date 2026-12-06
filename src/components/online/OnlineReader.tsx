"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { StatusBar } from "@/components/layout/AppShell";
import { ChapterReaderView } from "@/components/manga/ChapterReaderView";
import { ApiRequestError } from "@/lib/api/client";
import { loadOnlineManga, readOnlineParams } from "@/lib/api/onlineManga";
import { getChapterPages } from "@/lib/api/scraping";
import { routes } from "@/lib/routes";
import { useAsync } from "@/lib/useAsync";

export function OnlineReader() {
  const params = useSearchParams();
  const router = useRouter();
  const key = params.toString();
  const chapterUrl = params.get("chapter");

  const { data, loading, error, reload } = useAsync(key, async () => {
    const current = new URLSearchParams(key);
    if (!chapterUrl) throw new ApiRequestError(400, "Invalid link");
    const { source } = readOnlineParams(current);
    // El detalle sale de caché si se llegó navegando; tras recargar cuesta una petición más.
    const [manga, pages] = await Promise.all([loadOnlineManga(current), getChapterPages(chapterUrl, source)]);
    const chapter = manga.chapters.find((c) => c.id === chapterUrl);
    if (!chapter) throw new ApiRequestError(404, "Chapter not found");
    return { manga, chapter: { ...chapter, pages, pagesCount: pages.length } };
  });

  if (!data) {
    return (
      <div className="min-h-screen bg-[var(--color-dark)] py-8">
        <StatusBar loading={loading} error={error ?? undefined} onRetry={reload} />
      </div>
    );
  }

  return (
    <ChapterReaderView
      key={chapterUrl}
      manga={data.manga}
      chapter={data.chapter}
      onBackToManga={() => router.push(routes.onlineDetail(new URLSearchParams(key)))}
      onSelectChapter={(chapter) => router.push(routes.onlineRead(new URLSearchParams(key), chapter.id))}
    />
  );
}
