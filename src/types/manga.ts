export interface Chapter {
  id: string;
  number: number;
  title: string;
  releaseDate: string;
  pagesCount?: number;
  pages: string[];
}

export interface Manga {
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
