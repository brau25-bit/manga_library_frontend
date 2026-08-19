"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onResetView: () => void;
  isDetailOrReaderActive: boolean;
}

export function Navbar({
  searchQuery,
  onSearchChange,
  onResetView,
  isDetailOrReaderActive,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      id="navbar"
      className={`
        sticky top-0 left-0 right-0 z-50
        transition-all duration-200
        ${
          scrolled
            ? "bg-[var(--color-background)]/95 border-b-2 border-[var(--color-dark)] shadow-sm"
            : "bg-[var(--color-background)] border-b border-[var(--color-border)]"
        }
      `}
    >
      {/* Top red accent line */}
      <div className="h-1 bg-[var(--color-primary)] w-full" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo with Japanese Editorial Branding */}
          <div
            onClick={onResetView}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <span
              className="bg-[var(--color-primary)] text-[var(--color-paper-white)] font-mono text-xs font-bold px-2 py-1 tracking-tighter"
              style={{ fontFamily: "var(--font-mono)" }}
              aria-hidden="true"
            >
              MGA
            </span>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span
                  className="text-[var(--color-foreground)] font-black uppercase tracking-widest text-sm sm:text-base group-hover:text-[var(--color-primary)] transition-colors"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Manga Library
                </span>
                <span
                  className="text-[var(--color-primary)] font-bold text-xs font-jp"
                >
                  漫画ライブラリ
                </span>
              </div>
              <span className="technical-label text-[0.55rem]">
                VOL. 01 / ARCHIVE TERMINAL
              </span>
            </div>
          </div>

          {/* Quick Search Input inside Navbar */}
          <div className="flex-1 max-w-md mx-2 sm:mx-4">
            <div className="relative flex items-center">
              <span className="absolute left-3 font-mono text-xs text-[var(--color-primary)] font-bold">
                {">"}
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="SEARCH MANGA (TITLE, AUTHOR, GENRE)..."
                className="w-full bg-[var(--color-surface)] text-[var(--color-dark)] font-mono text-xs uppercase px-3 py-2 pl-7 border border-[var(--color-dark)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] placeholder:text-[var(--color-muted)] rounded-none"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange("")}
                  className="absolute right-2 font-mono text-xs text-[var(--color-muted)] hover:text-[var(--color-primary)] font-bold px-1"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Navigation CTA / Action */}
          <div className="hidden sm:flex items-center gap-3">
            {isDetailOrReaderActive && (
              <Button variant="outline" size="sm" onClick={onResetView}>
                ← CATALOG SEARCH
              </Button>
            )}
            <span className="technical-label text-[0.6rem] text-[var(--color-primary)] font-bold">
              ● API: READY (MOCK)
            </span>
          </div>

        </div>
      </div>
    </header>
  );
}
