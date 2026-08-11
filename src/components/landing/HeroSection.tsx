import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";

const covers = [
  {
    src: "/covers/void-chronicle.png",
    title: "Void Chronicle",
    titleJp: "ヴォイド・クロニクル",
    chapter: "VOL.12 / CH.187",
    tag: "reading" as const,
  },
  {
    src: "/covers/neon-epoch.png",
    title: "Neon Epoch",
    titleJp: "ネオン・エポック",
    chapter: "VOL.04 / CH.052",
    tag: "new" as const,
  },
  {
    src: "/covers/ghost-signal.png",
    title: "Ghost Signal",
    titleJp: "ゴースト・シグナル",
    chapter: "VOL.08 / CH.094",
    tag: "reading" as const,
  },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex items-center bg-editorial-grid overflow-hidden border-b-2 border-[var(--color-dark)]"
      style={{ minHeight: "100svh" }}
    >
      <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column — Editorial Hero Content (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* System / Issue Badge */}
            <div className="flex items-center gap-3">
              <span className="bg-[var(--color-primary)] text-[var(--color-paper-white)] font-mono text-[0.65rem] font-bold uppercase tracking-widest px-2 py-0.5">
                ISSUE 01 // 2026
              </span>
              <span className="technical-label">
                SYSTEM: ACTIVE — ARCHIVAL PUBLICATION
              </span>
            </div>

            {/* Main Editorial Heading */}
            <div className="flex flex-col relative">
              {/* Background Japanese Watermark Title */}
              <span
                className="text-[var(--color-border)] text-7xl sm:text-9xl font-black select-none pointer-events-none absolute -top-10 left-0 -z-10 opacity-40 tracking-tighter"
                style={{ fontFamily: "var(--font-jp)" }}
                aria-hidden="true"
              >
                漫画
              </span>

              <h1
                className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase leading-[0.92] tracking-tighter text-[var(--color-foreground)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                MANGA
                <br />
                <span className="text-[var(--color-primary)] inline-block relative">
                  ARCHIVE
                  <span className="absolute -bottom-1 left-0 right-0 h-2 bg-[var(--color-primary)] opacity-20" />
                </span>
              </h1>
              
              <p
                className="text-[var(--color-muted)] font-bold text-sm sm:text-base tracking-widest uppercase mt-2"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                デジタル漫画アーカイブ // DIGITAL PUBLICATION SYSTEM
              </p>
            </div>

            {/* Editorial Divider */}
            <div className="flex items-center gap-4 py-2">
              <div className="w-12 h-1 bg-[var(--color-primary)]" />
              <div className="flex-1 h-px bg-[var(--color-border)]" />
              <span className="technical-label">REF_001.MGA</span>
            </div>

            {/* Description */}
            <p
              className="text-[var(--color-foreground)] text-sm sm:text-base leading-relaxed max-w-xl font-medium"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Organize, track, and inspect your digital manga collection with the
              precision of a Japanese industrial archive. Read offline, track reading progress chapter by chapter, and manage your publication library.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Button variant="primary" size="lg" id="hero-enter-library">
                ENTER LIBRARY →
              </Button>
              <Button variant="outline" size="lg" id="hero-view-collection">
                EXPLORE CATALOG
              </Button>
            </div>

            {/* Archival Metrics Row */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t-2 border-[var(--color-dark)] mt-2">
              {[
                { num: "01", value: "10,240", label: "TITLES CATALOGED" },
                { num: "02", value: "580,000+", label: "CHAPTERS STORED" },
                { num: "03", value: "99.9%", label: "SYSTEM UPTIME" },
              ].map((metric) => (
                <div key={metric.num} className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[0.6rem] font-bold text-[var(--color-primary)]">
                      {metric.num}
                    </span>
                    <span className="technical-label">{metric.label}</span>
                  </div>
                  <span
                    className="text-[var(--color-dark)] font-black text-xl sm:text-2xl tracking-tight"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column — Magazine Showcase Poster Composition (5 cols) */}
          <div className="lg:col-span-5 relative hidden lg:flex flex-col gap-4">
            
            {/* Frame Box */}
            <div className="panel-editorial p-4 border-2 border-[var(--color-dark)] bg-[var(--color-surface)] relative">
              {/* Corner Registration Mark */}
              <div className="absolute -top-3 -right-3 bg-[var(--color-primary)] text-[var(--color-paper-white)] font-mono text-[0.6rem] font-bold px-2 py-0.5">
                ✦ PUBLICATION_SPEC
              </div>

              {/* Main Cover Highlight */}
              <div className="grid grid-cols-12 gap-3 items-stretch">
                
                {/* Featured Large Cover (8 cols) */}
                <div className="col-span-8 border border-[var(--color-dark)] relative overflow-hidden bg-[var(--color-dark)]">
                  <div className="relative w-full" style={{ aspectRatio: "2/3" }}>
                    <Image
                      src={covers[0].src}
                      alt={covers[0].title}
                      fill
                      className="object-cover"
                      priority
                      sizes="(max-width: 1200px) 300px, 400px"
                    />
                    <div className="absolute top-2 left-2">
                      <Tag variant={covers[0].tag}>{covers[0].tag}</Tag>
                    </div>
                  </div>
                  <div className="bg-[var(--color-dark)] p-3 text-[var(--color-paper-white)] border-t border-[var(--color-dark)] flex flex-col gap-1">
                    <span className="font-mono text-[0.6rem] text-[var(--color-primary)] font-bold">
                      RECOMMENDED ARCHIVE // 01
                    </span>
                    <h3
                      className="font-bold text-sm uppercase tracking-wider truncate"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {covers[0].title}
                    </h3>
                    <p className="font-jp text-xs text-[var(--color-border)]">
                      {covers[0].titleJp}
                    </p>
                  </div>
                </div>

                {/* Secondary Covers Column (4 cols) */}
                <div className="col-span-4 flex flex-col gap-3 justify-between">
                  {covers.slice(1).map((cover, idx) => (
                    <div
                      key={cover.title}
                      className="border border-[var(--color-dark)] bg-[var(--color-surface-card)] p-1.5 flex flex-col gap-1"
                    >
                      <div className="relative w-full" style={{ aspectRatio: "2/3" }}>
                        <Image
                          src={cover.src}
                          alt={cover.title}
                          fill
                          className="object-cover"
                          sizes="120px"
                        />
                      </div>
                      <div className="flex flex-col">
                        <span
                          className="font-bold text-[0.6rem] uppercase tracking-wide truncate text-[var(--color-dark)]"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {cover.title}
                        </span>
                        <span className="technical-label text-[0.55rem]">
                          {cover.chapter}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

              </div>

              {/* Bottom Editorial Caption */}
              <div className="mt-3 pt-2 border-t border-[var(--color-border)] flex items-center justify-between font-mono text-[0.65rem]">
                <span className="text-[var(--color-muted)]">
                  ARCHIVE REF: MGA-2026-JP
                </span>
                <span className="text-[var(--color-primary)] font-bold">
                  ● EDITORIAL PREVIEW
                </span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
