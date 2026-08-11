const features = [
  {
    num: "01",
    id: "library",
    kanji: "図書",
    title: "Library Index",
    subtitle: "CATALOG & ORGANIZE",
    description:
      "Catalog your complete manga collection. Filter by genre, author, serial status, or publication date with archival precision.",
  },
  {
    num: "02",
    id: "tracking",
    kanji: "追跡",
    title: "Progress Tracker",
    subtitle: "CHAPTER TRACKING",
    description:
      "Track your reading progress volume by volume, chapter by chapter. Pick up instantly from your last reading position.",
  },
  {
    num: "03",
    id: "downloads",
    kanji: "保存",
    title: "Offline Storage",
    subtitle: "LOCAL ARCHIVE",
    description:
      "Download complete chapters for offline reading. Maintain high-resolution local publication archives anywhere.",
  },
  {
    num: "04",
    id: "history",
    kanji: "履歴",
    title: "Reading History",
    subtitle: "TIMELINE LOGS",
    description:
      "Detailed reading log timeline. Audit your activity history across all titles with chronological accuracy.",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative py-20 border-b-2 border-[var(--color-dark)] bg-[var(--color-surface)]"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4 pb-4 border-b border-[var(--color-border)]">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[var(--color-primary)]" />
              <span className="technical-label text-[var(--color-primary)]">
                02 // SYSTEM MODULES (機能)
              </span>
            </div>
            <h2
              className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[var(--color-dark)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              ARCHIVAL CAPABILITIES
            </h2>
          </div>
          <p className="text-[var(--color-muted)] text-xs sm:text-sm max-w-xs font-mono">
            Designed to support intense digital reading, cataloging, and local publication archiving.
          </p>
        </div>

        {/* Features Grid — Editorial 4-column Industrial Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature) => (
            <article
              key={feature.id}
              id={`feature-${feature.id}`}
              className="panel-interactive flex flex-col justify-between p-6 bg-[var(--color-surface-card)] relative"
            >
              {/* Header inside Card */}
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between border-b border-[var(--color-border)] pb-3">
                  <span
                    className="text-3xl font-black text-[var(--color-primary)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {feature.num}
                  </span>
                  <span
                    className="font-jp text-lg font-bold text-[var(--color-dark)] opacity-40"
                  >
                    {feature.kanji}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="technical-label text-[0.6rem] text-[var(--color-primary)]">
                    {feature.subtitle}
                  </span>
                  <h3
                    className="text-lg font-bold uppercase tracking-wide text-[var(--color-dark)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {feature.title}
                  </h3>
                </div>

                <p className="text-[var(--color-muted)] text-xs leading-relaxed font-medium">
                  {feature.description}
                </p>
              </div>

              {/* Card Footer Line Accent */}
              <div className="mt-8 pt-3 border-t border-[var(--color-border)] flex items-center justify-between">
                <span className="technical-label text-[0.55rem]">
                  MODULE_{feature.id.toUpperCase()}
                </span>
                <span className="text-[var(--color-primary)] font-bold text-xs">
                  →
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
