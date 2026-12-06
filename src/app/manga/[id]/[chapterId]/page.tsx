"use client";

import { useParams, useRouter } from "next/navigation";
import { StatusBar } from "@/components/layout/AppShell";
import { ChapterReaderView } from "@/components/manga/ChapterReaderView";
import { ApiRequestError } from "@/lib/api/client";
import { getChapterImages, pageUrl } from "@/lib/api/library";
import { loadLibraryManga } from "@/lib/api/libraryManga";
import { routes } from "@/lib/routes";
import { useAsync } from "@/lib/useAsync";

export default function LibraryReaderPage() {
  const { id, chapterId } = useParams<{ id: string; chapterId: string }>();
  const router = useRouter();

  const { data, loading, error, reload } = useAsync(`${id}/${chapterId}`, async () => {
    const [manga, images] = await Promise.all([loadLibraryManga(id), getChapterImages(chapterId)]);
    const chapter = manga.chapters.find((c) => c.id === chapterId);
    if (!chapter) throw new ApiRequestError(404, "Chapter not found");
    const pages = images.map((img) => pageUrl(img));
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
      key={chapterId}
      manga={data.manga}
      chapter={data.chapter}
      onBackToManga={() => router.push(routes.manga(id))}
      onSelectChapter={(chapter) => router.push(routes.chapter(id, chapter.id))}
    />
  );
}
