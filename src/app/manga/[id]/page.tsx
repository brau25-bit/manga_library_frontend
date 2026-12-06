"use client";

import { useParams, useRouter } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { MangaDetailView } from "@/components/manga/MangaDetailView";
import { loadLibraryManga } from "@/lib/api/libraryManga";
import { routes } from "@/lib/routes";
import { useAsync } from "@/lib/useAsync";

export default function LibraryMangaPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: manga, loading, error, reload } = useAsync(id, () => loadLibraryManga(id));

  return (
    <AppShell loading={loading} error={error} onRetry={reload}>
      {manga && (
        <MangaDetailView
          manga={manga}
          onBack={() => router.push(routes.home())}
          onSelectChapter={(chapter) => router.push(routes.chapter(id, chapter.id))}
        />
      )}
    </AppShell>
  );
}
