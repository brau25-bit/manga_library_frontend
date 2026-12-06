/** Serie de la biblioteca con sus capítulos ya convertidos a los tipos de la UI. */
import type { Manga } from "@/types/manga";
import { capituloToChapter, serieToManga } from "./adapters";
import { getChapters, getSerie } from "./library";

export async function loadLibraryManga(serieId: string): Promise<Manga> {
  const [serie, capitulos] = await Promise.all([getSerie(serieId), getChapters(serieId)]);
  // El API ordena ascendente; la UI (detalle y prev/next del lector) espera el más nuevo primero.
  return serieToManga(serie, capitulos.map(capituloToChapter).reverse());
}
