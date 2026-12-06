/** Cliente de webDownloads (biblioteca) vía gateway: /api/v1/manga-library/* */
import { API_BASE, apiFetch } from "./client";

export type Serie = {
  id: string;
  source: string;
  title: string;
  cover: string | null;
  serie_url: string | null;
  system_path: string;
  status: string | null;
  created: string;
  update_at: string;
};

export type Capitulo = {
  id: string;
  serie_id: string;
  chapter_url: string;
  chapter_number: number;
  system_path: string;
  created: string | null;
  updated_at: string | null;
};

export type Imagen = {
  id: string;
  chapter_id: string;
  img_url: string;
  img_number: number;
  system_path: string | null;
  created: string | null;
  updated_at: string | null;
};

// El gateway desplegado monta webDownloads en /api/v1/manga-library (la doc dice /download).
const PREFIX = "/manga-library";

export const getSeries = () => apiFetch<Serie[]>(`${PREFIX}/manga`);
export const getSerie = (id: string) => apiFetch<Serie>(`${PREFIX}/manga/${id}`);
/** OJO: el :id es el de la SERIE. */
export const getChapters = (serieId: string) => apiFetch<Capitulo[]>(`${PREFIX}/chapter/${serieId}`);
export const getChapterImages = (chapterId: string) =>
  apiFetch<Imagen[]>(`${PREFIX}/chapter/${chapterId}/images`);

/** URL de una página descargada (no usar img_url). */
export function pageUrl(img: Imagen, chapter?: Capitulo): string {
  const dir = (img.system_path ?? chapter?.system_path ?? "").replace(/^\/+/, "");
  const encoded = dir.split("/").filter(Boolean).map(encodeURIComponent).join("/");
  return `${API_BASE}${PREFIX}/images/${encoded}/${img.img_number}.jpg`;
}
