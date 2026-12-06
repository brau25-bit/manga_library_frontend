"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { MangaDetailView } from "@/components/manga/MangaDetailView";
import { loadOnlineManga } from "@/lib/api/onlineManga";
import { routes } from "@/lib/routes";
import { useAsync } from "@/lib/useAsync";

export function OnlineDetail() {
  const params = useSearchParams();
  const router = useRouter();
  const key = params.toString();
  const { data: manga, loading, error, reload } = useAsync(key, () => loadOnlineManga(new URLSearchParams(key)));

  return (
    <AppShell loading={loading} error={error} onRetry={reload}>
      {manga && (
        <MangaDetailView
          manga={manga}
          onBack={() => router.push(routes.home())}
          onSelectChapter={(chapter) => router.push(routes.onlineRead(new URLSearchParams(key), chapter.id))}
        />
      )}
    </AppShell>
  );
}
