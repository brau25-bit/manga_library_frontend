import Image from "next/image";
import { Tag } from "@/components/ui/Tag";

type TagVariant = "reading" | "completed" | "new" | "downloading";

const mangaTitles: {
  src: string;
  title: string;
  titleJp: string;
  author: string;
  chapter: string;
  tag: TagVariant;
  issue: string;
}[] = [
  {
    src: "/covers/void-chronicle.png",
    title: "Void Chronicle",
    titleJp: "ヴォイド・クロニクル",
    author: "K. Yashiro",
    chapter: "CH. 187",
    tag: "reading",
    issue: "VOL. 12",
  },
  {
    src: "/covers/neon-epoch.png",
    title: "Neon Epoch",
    titleJp: "ネオン・エポック",
    author: "Kaito Tanaka",
    chapter: "CH. 052",
    tag: "new",
    issue: "VOL. 04",
  },
  {
    src: "/covers/iron-protocol.png",
    title: "Iron Protocol",
    titleJp: "アイアン・プロトコル",
    author: "Kenjiro T.",
    chapter: "CH. 231",
    tag: "completed",
    issue: "VOL. 18",
  },
  {
    src: "/covers/ghost-signal.png",
    title: "Ghost Signal",
    titleJp: "ゴースト・シグナル",
    author: "Kurenai Rei",
    chapter: "CH. 094",
    tag: "reading",
    issue: "VOL. 08",
  },
  {
    src: "/covers/crimson-data.png",
    title: "Crimson Data",
    titleJp: "クリムゾン・データ",
    author: "Akira Sato",
    chapter: "CH. 068",
    tag: "new",
    issue: "VOL. 05",
  },
];

export function PreviewSection() {
  return (
    <section
      id="preview"
      className="relative py-20 bg-editorial-grid border-b-2 border-[var(--color-dark)]"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4 pb-4 border-b border-[var(--color-border)]">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[var(--color-primary)]" />
              <span className="technical-label text-[var(--color-primary)]">
                03 // ARCHIVE SHOWCASE (作品集)
              </span>
            </div>
            <h2
              className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[var(--color-dark)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              FEATURED PUBLICATIONS
            </h2>
          </div>
          <span className="technical-label text-[0.65rem] font-bold">
            SHOWING 5 ARCHIVAL ENTRIES
          </span>
        </div>

        {/* Manga Showcase Grid — 5 columns editorial layout */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {mangaTitles.map((manga, idx) => (
            <article
              key={manga.title}
              id={`manga-card-${manga.title.toLowerCase().replace(/\s+/g, "-")}`}
              className="panel-interactive flex flex-col overflow-hidden bg-[var(--color-surface-card)]"
            >
              {/* Cover Frame */}
              <div className="relative w-full border-b border-[var(--color-dark)] bg-[var(--color-dark)]" style={{ aspectRatio: "2/3" }}>
                <Image
                  src={manga.src}
                  alt={`${manga.title} cover`}
                  fill
                  loading="lazy"
                  className="object-cover"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                />
                
                {/* Tag Overlay */}
                <div className="absolute top-2 left-2">
                  <Tag variant={manga.tag}>{manga.tag}</Tag>
                </div>
                
                {/* Index badge */}
                <div className="absolute bottom-2 right-2 bg-[var(--color-dark)] text-[var(--color-paper-white)] font-mono text-[0.55rem] font-bold px-1.5 py-0.5">
                  0{idx + 1}
                </div>
              </div>

              {/* Editorial Card Content */}
              <div className="p-3 flex flex-col gap-1.5 flex-1 justify-between">
                <div className="flex flex-col gap-0.5">
                  <span className="technical-label text-[0.55rem] text-[var(--color-primary)]">
                    {manga.issue}
                  </span>
                  <h3
                    className="text-[var(--color-dark)] font-bold text-xs uppercase tracking-wide truncate"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {manga.title}
                  </h3>
                  <span className="font-jp text-[0.65rem] text-[var(--color-muted)] truncate">
                    {manga.titleJp}
                  </span>
                </div>

                <div className="pt-2 border-t border-[var(--color-border)] flex items-center justify-between">
                  <span className="technical-label text-[0.6rem] font-bold text-[var(--color-dark)]">
                    {manga.chapter}
                  </span>
                  <span className="technical-label text-[0.55rem]">
                    {manga.author}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
