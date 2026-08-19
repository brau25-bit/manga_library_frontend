"use client";

import { useState, useMemo } from "react";
import { MOCK_MANGA_LIST } from "@/data/mockManga";
import { Manga, Chapter } from "@/types/manga";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { MangaRowCard } from "@/components/manga/MangaRowCard";
import { MangaDetailView } from "@/components/manga/MangaDetailView";
import { ChapterReaderView } from "@/components/manga/ChapterReaderView";
import { Tag } from "@/components/ui/Tag";

const ALL_GENRES = [
  "ALL",
  "Cyberpunk",
  "Dark Fantasy",
  "Action",
  "Sci-Fi",
  "Supernatural",
  "Mecha",
  "Thriller",
];

export default function Home() {
  // Application State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("ALL");
  const [selectedManga, setSelectedManga] = useState<Manga | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<{
    manga: Manga;
    chapter: Chapter;
  } | null>(null);

  // Filter Manga List based on search query and selected genre
  const filteredMangaList = useMemo(() => {
    return MOCK_MANGA_LIST.filter((manga) => {
      const matchesSearch =
        manga.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        manga.titleJp.toLowerCase().includes(searchQuery.toLowerCase()) ||
        manga.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        manga.genres.some((g) =>
          g.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesGenre =
        selectedGenre === "ALL" || manga.genres.includes(selectedGenre);

      return matchesSearch && matchesGenre;
    });
  }, [searchQuery, selectedGenre]);

  // Handlers
  const handleResetView = () => {
    setSelectedChapter(null);
    setSelectedManga(null);
  };

  const handleSelectManga = (manga: Manga) => {
    setSelectedChapter(null);
    setSelectedManga(manga);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectChapter = (chapter: Chapter) => {
    if (selectedManga) {
      setSelectedChapter({ manga: selectedManga, chapter });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // View 3: Chapter Reader Active
  if (selectedChapter) {
    return (
      <ChapterReaderView
        manga={selectedChapter.manga}
        chapter={selectedChapter.chapter}
        onBackToManga={() => setSelectedChapter(null)}
        onSelectChapter={handleSelectChapter}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] flex flex-col justify-between">
      {/* Sticky Navbar */}
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onResetView={handleResetView}
        isDetailOrReaderActive={selectedManga !== null}
      />

      <main className="flex-1">
        {/* View 2: Manga Detail View Active */}
        {selectedManga ? (
          <MangaDetailView
            manga={selectedManga}
            onBack={handleResetView}
            onSelectChapter={handleSelectChapter}
          />
        ) : (
          /* View 1: Search View (Manga results in Rows) */
          <div className="mx-auto max-w-6xl px-4 md:px-6 py-8 flex flex-col gap-8">
            
            {/* Editorial Search Header & Filters */}
            <div className="panel-editorial p-6 sm:p-8 bg-[var(--color-surface)] border-2 border-[var(--color-dark)] flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[var(--color-primary)]" />
                  <span className="technical-label text-[var(--color-primary)] font-bold">
                    SEARCH ENDPOINT SIMULATION // 検索
                  </span>
                </div>

                <h1
                  className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[var(--color-dark)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  MANGA CATALOG SEARCH
                </h1>
                
                <p className="text-sm text-[var(--color-muted)] font-medium max-w-xl">
                  Search across catalog titles, authors, and genres. Results are formatted in editorial rows ready for API integration.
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
                  placeholder="TYPE TITLE, AUTHOR OR GENRE (E.G. VOID, KAITO, CYBERPUNK)..."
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
                  GENRE FILTER:
                </span>
                {ALL_GENRES.map((genre) => (
                  <button
                    key={genre}
                    onClick={() => setSelectedGenre(genre)}
                    className={`cursor-pointer transition-all ${
                      selectedGenre === genre
                        ? "scale-105"
                        : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Tag
                      variant={selectedGenre === genre ? "reading" : "default"}
                    >
                      {genre}
                    </Tag>
                  </button>
                ))}
              </div>
            </div>

            {/* Results Section Header */}
            <div className="flex items-center justify-between border-b-2 border-[var(--color-dark)] pb-3">
              <div className="flex items-center gap-3">
                <span className="bg-[var(--color-primary)] text-[var(--color-paper-white)] font-mono text-xs font-bold px-2 py-0.5">
                  ROWS LAYOUT
                </span>
                <h2
                  className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[var(--color-dark)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  SEARCH RESULTS ({filteredMangaList.length})
                </h2>
              </div>
              <span className="technical-label text-[0.6rem]">
                DISPLAY: ROW CARDS
              </span>
            </div>

            {/* Results List — Rendered in Rows (en filas) */}
            {filteredMangaList.length > 0 ? (
              <div className="flex flex-col gap-4">
                {filteredMangaList.map((manga) => (
                  <MangaRowCard
                    key={manga.id}
                    manga={manga}
                    onSelect={handleSelectManga}
                  />
                ))}
              </div>
            ) : (
              /* Empty Search Results State */
              <div className="panel-editorial p-12 bg-[var(--color-surface)] border-2 border-[var(--color-dark)] flex flex-col items-center justify-center text-center gap-4">
                <span className="text-4xl text-[var(--color-primary)] font-mono font-bold">
                  [ 0 RESULTS ]
                </span>
                <div className="flex flex-col gap-1">
                  <h3
                    className="font-bold text-lg uppercase tracking-wide text-[var(--color-dark)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    NO MANGA FOUND MATCHING "{searchQuery}"
                  </h3>
                  <p className="text-xs text-[var(--color-muted)] font-mono">
                    Try clearing your search query or selecting "ALL" in the genre filters.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedGenre("ALL");
                  }}
                  className="mt-2 text-xs font-mono font-bold text-[var(--color-primary)] underline uppercase hover:text-[var(--color-dark)] cursor-pointer"
                >
                  RESET SEARCH & FILTERS →
                </button>
              </div>
            )}

          </div>
        )}
      </main>

      {/* Editorial Footer */}
      <Footer />
    </div>
  );
}
