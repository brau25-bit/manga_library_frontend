export interface Chapter {
  id: string;
  number: number;
  title: string;
  releaseDate: string;
  pagesCount?: number;
  pages: string[];
}

export interface Manga {
  /** "library": descargado (webDownloads) · "online": leído en vivo desde la fuente (webScrapping). */
  origin?: "library" | "online";
  source?: string;
  id: string;
  slug: string;
  title: string;
  titleJp: string;
  author: string;
  artist: string;
  coverUrl: string;
  status: string;
  rating?: number;
  synopsis: string;
  genres: string[];
  totalChapters?: number;
  lastUpdated: string;
  chapters: Chapter[];
}
