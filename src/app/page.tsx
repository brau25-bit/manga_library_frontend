"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Manga } from "@/types/manga";
import { AppShell } from "@/components/layout/AppShell";
import { MangaRowCard } from "@/components/manga/MangaRowCard";
import { SourceSearchPanel } from "@/components/manga/SourceSearchPanel";
import { DownloadsPanel } from "@/components/manga/DownloadsPanel";
import { useDownloads } from "@/lib/useDownloads";
import { Tag } from "@/components/ui/Tag";
import { errorMessage } from "@/lib/api/client";
import { getSeries } from "@/lib/api/library";
import { serieToManga } from "@/lib/api/adapters";
import { routes } from "@/lib/routes";

export default function Home() {
  const router = useRouter();
  const [library, setLibrary] = useState<Manga[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSource, setSelectedSource] = useState("ALL");

  const loadLibrary = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const series = await getSeries();
      setLibrary(series.map((s) => serieToManga(s)));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Filtro inicial desde ?q= (el navbar de otras páginas redirige aquí al escribir).
    const q = new URLSearchParams(window.location.search).get("q");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- estado inicial desde la URL
    if (q) setSearchQuery(q);
    loadLibrary();
  }, [loadLibrary]);

  // Al completarse una descarga se recarga la biblioteca para mostrar sus capítulos.
  const { jobs: downloadJobs, startDownload, dismiss: dismissDownload } = useDownloads(loadLibrary);
  const activeDownloadTitles = useMemo(
    () =>
      new Set(
        downloadJobs
          .filter((j) => j.status === "queuing" || j.status === "downloading")
          .map((j) => j.title.toLowerCase())
      ),
    [downloadJobs]
  );

  const libraryTitles = useMemo(
    () => new Set(library.map((m) => m.title.toLowerCase())),
    [library]
  );

  const sources = useMemo(
    () => ["ALL", ...Array.from(new Set(library.map((m) => m.titleJp)))],
    [library]
  );

  // Filtrado en cliente (el API no tiene búsqueda ni paginación)
  const filteredMangaList = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return library.filter(
      (manga) =>
        manga.title.toLowerCase().includes(q) &&
        (selectedSource === "ALL" || manga.titleJp === selectedSource)
    );
  }, [library, searchQuery, selectedSource]);

  return (
    <AppShell
      loading={loading}
      error={error}
      onRetry={loadLibrary}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
    >
          <div className="mx-auto max-w-6xl px-4 md:px-6 py-8 flex flex-col gap-8">
            
            {/* Editorial Search Header & Filters */}
            <div className="panel-editorial p-6 sm:p-8 bg-[var(--color-surface)] border-2 border-[var(--color-dark)] flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[var(--color-primary)]" />
                  <span className="technical-label text-[var(--color-primary)] font-bold">
                    LIBRARY // ライブラリ
                  </span>
                </div>

                <h1
                  className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[var(--color-dark)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  MANGA LIBRARY
                </h1>
                
                <p className="text-sm text-[var(--color-muted)] font-medium max-w-xl">
                  Series already downloaded to your library.
                </p>
              </div>

              {/* Main Search Input */}
              <div className="relative flex items-center">
                <span className="absolute left-4 font-mono text-sm text-[var(--color-primary)] font-bold">
                  SEARCH {">"}
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="FILTER BY TITLE..."
                  className="w-full bg-[var(--color-surface-card)] text-[var(--color-dark)] font-mono text-xs sm:text-sm uppercase px-4 py-3.5 pl-24 sm:pl-28 border-2 border-[var(--color-dark)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] placeholder:text-[var(--color-muted)] rounded-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 font-mono text-xs text-[var(--color-muted)] hover:text-[var(--color-primary)] font-bold px-2 py-1"
                  >
                    CLEAR ✕
                  </button>
                )}
              </div>

              {/* Genre Filter Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--color-border)]">
                <span className="technical-label text-[0.6rem] mr-2">
                  SOURCE FILTER:
                </span>
                {sources.map((genre) => (
                  <button
                    key={genre}
                    onClick={() => setSelectedSource(genre)}
                    className={`cursor-pointer transition-all ${
                      selectedSource === genre
                        ? "scale-105"
                        : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Tag
                      variant={selectedSource === genre ? "reading" : "default"}
                    >
                      {genre}
                    </Tag>
                  </button>
                ))}
              </div>
            </div>

            <DownloadsPanel jobs={downloadJobs} onDismiss={dismissDownload} />

            <SourceSearchPanel
              libraryTitles={libraryTitles}
              activeDownloadTitles={activeDownloadTitles}
              onDownload={async (pick, detail, source) => {
                await startDownload(pick, detail, source);
                loadLibrary();
              }}
              onReadOnline={(pick, _detail, source) => router.push(routes.online(pick, source))}
            />

            {/* Results Section Header */}
            <div className="flex items-center justify-between border-b-2 border-[var(--color-dark)] pb-3">
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline bg-[var(--color-primary)] text-[var(--color-paper-white)] font-mono text-xs font-bold px-2 py-0.5 whitespace-nowrap">
                  GRID LAYOUT
                </span>
                <h2
                  className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[var(--color-dark)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  LIBRARY ({filteredMangaList.length})
                </h2>
              </div>
              <span className="hidden sm:inline technical-label text-[0.6rem]">
                DISPLAY: GRID
              </span>
            </div>

            {/* Biblioteca en cuadrícula de tarjetas cuadradas */}
            {error && library.length === 0 ? null : filteredMangaList.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {filteredMangaList.map((manga) => (
                  <MangaRowCard
                    key={manga.id}
                    manga={manga}
                    onSelect={(manga) => router.push(routes.manga(manga.id))}
                  />
                ))}
              </div>
            ) : (
              /* Empty Search Results State */
              <div className="panel-editorial p-12 bg-[var(--color-surface)] border-2 border-[var(--color-dark)] flex flex-col items-center justify-center text-center gap-4">
                <span className="text-2xl sm:text-4xl whitespace-nowrap text-[var(--color-primary)] font-mono font-bold">
                  [ 0 RESULTS ]
                </span>
                <div className="flex flex-col gap-1">
                  <h3
                    className="font-bold text-lg uppercase tracking-wide text-[var(--color-dark)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {library.length === 0 && !loading
                      ? "YOUR LIBRARY IS EMPTY"
                      : <>NO MANGA FOUND MATCHING &quot;{searchQuery}&quot;</>}
                  </h3>
                  <p className="text-xs text-[var(--color-muted)] font-mono">
                    {library.length === 0
                      ? "Use SOURCE SEARCH above to find a series and download it."
                      : <>Try clearing your search query or selecting &quot;ALL&quot; in the source filters.</>}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedSource("ALL");
                  }}
                  className="mt-2 text-xs font-mono font-bold text-[var(--color-primary)] underline uppercase hover:text-[var(--color-dark)] cursor-pointer"
                >
                  RESET SEARCH & FILTERS →
                </button>
              </div>
            )}

          </div>
    </AppShell>
  );
}
