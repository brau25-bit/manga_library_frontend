"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

export function Navbar() {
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
        fixed top-0 left-0 right-0 z-50
        transition-all duration-200
        ${
          scrolled
            ? "bg-[var(--color-background)]/95 backdrop-blur-none border-b-2 border-[var(--color-dark)] shadow-sm"
            : "bg-transparent border-b border-[var(--color-border)]"
        }
      `}
    >
      {/* Top red accent line */}
      <div className="h-1 bg-[var(--color-primary)] w-full" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo with Japanese Editorial Branding */}
          <div className="flex items-center gap-3">
            <span
              className="bg-[var(--color-primary)] text-[var(--color-paper-white)] font-bold text-xs px-1.5 py-0.5 tracking-tighter"
              style={{ fontFamily: "var(--font-mono)" }}
              aria-hidden="true"
            >
              MGA
            </span>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span
                  className="text-[var(--color-foreground)] font-black uppercase tracking-widest text-sm"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Manga Library
                </span>
                <span
                  className="text-[var(--color-primary)] font-bold text-xs"
                  style={{ fontFamily: "var(--font-jp)" }}
                >
                  漫画ライブラリ
                </span>
              </div>
              <span className="technical-label text-[0.55rem]">
                VOL. 01 / ARCHIVE
              </span>
            </div>
          </div>

          {/* Navigation Items & CTA */}
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center gap-6 font-mono text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
              <a
                href="#hero"
                className="hover:text-[var(--color-primary)] transition-colors"
              >
                01. Archive
              </a>
              <a
                href="#features"
                className="hover:text-[var(--color-primary)] transition-colors"
              >
                02. Modules
              </a>
              <a
                href="#preview"
                className="hover:text-[var(--color-primary)] transition-colors"
              >
                03. Showcase
              </a>
            </nav>

            <Button variant="primary" size="sm">
              Enter Library →
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
