"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Manga, Chapter } from "@/types/manga";
import { Button } from "@/components/ui/Button";

interface ChapterReaderViewProps {
  manga: Manga;
  chapter: Chapter;
  onBackToManga: () => void;
  onSelectChapter: (chapter: Chapter) => void;
}

export function ChapterReaderView({
  manga,
  chapter,
  onBackToManga,
  onSelectChapter,
}: ChapterReaderViewProps) {
  const [readingMode, setReadingMode] = useState<"vertical" | "single">("vertical");
  const [currentPageIndex, setCurrentPageIndex] = useState(0);

  // Find previous & next chapter
  // En página única, las tiras largas dejan el scroll abajo: volver al inicio al cambiar de página.
  useEffect(() => {
    if (readingMode === "single") window.scrollTo({ top: 0 });
  }, [currentPageIndex, readingMode]);

  const currentChapterIdx = manga.chapters.findIndex((c) => c.id === chapter.id);
  const prevChapter =
    currentChapterIdx < manga.chapters.length - 1
      ? manga.chapters[currentChapterIdx + 1]
      : null;
  const nextChapter =
    currentChapterIdx > 0 ? manga.chapters[currentChapterIdx - 1] : null;

  return (
    <div className="min-h-screen bg-[var(--color-dark)] text-[var(--color-paper-white)] flex flex-col">
      {/* Sticky Reader Header Controls */}
      <header className="sticky top-0 z-40 bg-[var(--color-dark)]/95 border-b border-[var(--color-border-dark)] px-4 md:px-8 py-3 flex flex-wrap items-center justify-between gap-3 backdrop-blur-none">
        {/* Left: Back & Manga Title */}
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" onClick={onBackToManga} className="text-[var(--color-paper-white)] border-[var(--color-border-dark)] hover:bg-[var(--color-primary)]">
            ← BACK TO MANGA
          </Button>

          <div className="flex flex-col">
            <span
              className="text-sm font-bold uppercase tracking-wider text-[var(--color-paper-white)] truncate max-w-[200px] sm:max-w-[300px]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {manga.title}
            </span>
            <span className="technical-label text-[0.6rem] text-[var(--color-primary)] font-bold">
              CH. {chapter.number} — {chapter.title}
            </span>
          </div>
        </div>

        {/* Center/Right Controls: View Mode & Chapter Nav */}
        <div className="flex items-center gap-3">
          {/* Reading Mode Switcher */}
          <div className="hidden sm:flex border border-[var(--color-border-dark)] bg-[var(--color-dark-secondary)] p-0.5 font-mono text-xs">
            <button
              onClick={() => setReadingMode("vertical")}
              className={`px-3 py-1 cursor-pointer font-bold ${
                readingMode === "vertical"
                  ? "bg-[var(--color-primary)] text-[var(--color-paper-white)]"
                  : "text-[var(--color-muted)] hover:text-[var(--color-paper-white)]"
              }`}
            >
              STRIP VIEW
            </button>
            <button
              onClick={() => setReadingMode("single")}
              className={`px-3 py-1 cursor-pointer font-bold ${
                readingMode === "single"
                  ? "bg-[var(--color-primary)] text-[var(--color-paper-white)]"
                  : "text-[var(--color-muted)] hover:text-[var(--color-paper-white)]"
              }`}
            >
              PAGE BY PAGE
            </button>
          </div>

          {/* Chapter Selector Navigation */}
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              disabled={!prevChapter}
              onClick={() => prevChapter && onSelectChapter(prevChapter)}
              className="text-[var(--color-paper-white)] border-[var(--color-border-dark)] disabled:opacity-30"
            >
              ← PREV
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={!nextChapter}
              onClick={() => nextChapter && onSelectChapter(nextChapter)}
              className="text-[var(--color-paper-white)] border-[var(--color-border-dark)] disabled:opacity-30"
            >
              NEXT →
            </Button>
          </div>
        </div>
      </header>

      {/* Main Chapter Content Container (Centered & Responsive) */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-2 sm:px-4 py-8 flex flex-col items-center">
        
        {/* Mode 1: Vertical Scroll Strip (Default for manga reading) */}
        {readingMode === "vertical" ? (
          <div className="flex flex-col gap-6 w-full items-center">
            {chapter.pages.map((pageUrl, idx) => (
              <div
                key={idx}
                className="relative w-full max-w-2xl border border-[var(--color-border-dark)] bg-black shadow-2xl overflow-hidden"
              >
                <ReaderPage src={pageUrl} pageNumber={idx + 1} priority={idx === 0} />
                {/* Page Number Annotation */}
                <div className="bg-[var(--color-dark-secondary)] px-3 py-1 font-mono text-[0.65rem] text-[var(--color-muted)] flex justify-between items-center border-t border-[var(--color-border-dark)]">
                  <span>MANGA PAGE {idx + 1} OF {chapter.pages.length}</span>
                  <span className="text-[var(--color-primary)] font-bold">CH. {chapter.number}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Mode 2: Single Page View */
          <div className="flex flex-col items-center gap-4 w-full">
            <div className="relative w-full max-w-2xl border border-[var(--color-border-dark)] bg-black shadow-2xl overflow-hidden">
              <ReaderPage
                key={chapter.pages[currentPageIndex]}
                src={chapter.pages[currentPageIndex]}
                pageNumber={currentPageIndex + 1}
                priority
              />
              <div className="bg-[var(--color-dark-secondary)] px-4 py-2 font-mono text-xs text-[var(--color-paper-white)] flex justify-between items-center border-t border-[var(--color-border-dark)]">
                <span>PAGE {currentPageIndex + 1} / {chapter.pages.length}</span>
                <span className="text-[var(--color-primary)] font-bold">{manga.title}</span>
              </div>
            </div>

            {/* Single Page Control Buttons */}
            <div className="flex items-center gap-4">
              <Button
                variant="secondary"
                size="sm"
                disabled={currentPageIndex === 0}
                onClick={() => setCurrentPageIndex((prev) => Math.max(0, prev - 1))}
              >
                ← PREV PAGE
              </Button>
              <span className="font-mono text-xs">
                {currentPageIndex + 1} of {chapter.pages.length}
              </span>
              <Button
                variant="secondary"
                size="sm"
                disabled={currentPageIndex === chapter.pages.length - 1}
                onClick={() =>
                  setCurrentPageIndex((prev) =>
                    Math.min(chapter.pages.length - 1, prev + 1)
                  )
                }
              >
                NEXT PAGE →
              </Button>
            </div>
          </div>
        )}

        {/* Chapter Reader Bottom Footer Navigation */}
        <div className="w-full max-w-2xl mt-12 pt-8 border-t border-[var(--color-border-dark)] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
          <div className="flex flex-col">
            <span className="text-[var(--color-muted)] text-[0.65rem]">FINISHED READING</span>
            <span className="text-[var(--color-paper-white)] font-bold">CHAPTER {chapter.number}: {chapter.title}</span>
          </div>

          <div className="flex items-center gap-3">
            {prevChapter && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onSelectChapter(prevChapter)}
                className="text-[var(--color-paper-white)] border-[var(--color-border-dark)]"
              >
                ← CH. {prevChapter.number}
              </Button>
            )}
            {nextChapter && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => onSelectChapter(nextChapter)}
              >
                CH. {nextChapter.number} →
              </Button>
            )}
          </div>
        </div>

      </main>
    </div>
  );
}

/**
 * Página del lector con su proporción natural: las tiras de manhwa suelen ser
 * mucho más altas que anchas, así que no se fuerza ningún aspect ratio.
 * Mientras carga reserva altura para que el lazy loading no pida todas a la vez.
 */
function ReaderPage({ src, pageNumber, priority }: { src: string; pageNumber: number; priority?: boolean }) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  return (
    <div className="relative w-full" style={status === "loaded" ? undefined : { minHeight: "60vh" }}>
      {status !== "loaded" && (
        <div className="absolute inset-0 flex items-center justify-center font-mono text-xs text-[var(--color-muted)]">
          {status === "error" ? `PAGE ${pageNumber} FAILED TO LOAD` : `LOADING PAGE ${pageNumber}…`}
        </div>
      )}
      {status !== "error" && (
        <Image
          referrerPolicy="no-referrer"
          src={src}
          alt={`Page ${pageNumber}`}
          width={0}
          height={0}
          sizes="(max-width: 768px) 100vw, 672px"
          priority={priority}
          className="block w-full h-auto"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
        />
      )}
    </div>
  );
}
