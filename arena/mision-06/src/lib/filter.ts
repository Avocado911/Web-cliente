import type { Book, ShelfId } from "./types";
import { SHELF_IDS } from "./types";

export const SORT_KEYS = ["titulo", "anio", "paginas"] as const;
export type SortKey = (typeof SORT_KEYS)[number];

// ?orden=lo-que-sea -> "titulo"; asi el <select> siempre recibe una opcion que existe
export function toSortKey(value: unknown): SortKey {
  return SORT_KEYS.includes(value as SortKey) ? (value as SortKey) : "titulo";
}

export interface BookFilter {
  q?: string;
  shelf?: string;
  sort?: string;
  // solo estos libros (la estanteria personal los pide de una vez)
  slugs?: string[];
}

// para comparar sin tildes ni mayusculas: "Drácula" y "dracula" casan
function normalize(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function isShelf(value: unknown): value is ShelfId {
  return typeof value === "string" && (SHELF_IDS as string[]).includes(value);
}

// funcion pura: no toca el array que recibe, devuelve uno nuevo.
// la usan la pagina del catalogo (servidor) y el GET del API
export function filterBooks(books: Book[], { q, shelf, sort, slugs }: BookFilter): Book[] {
  const query = normalize(q?.trim() ?? "");

  const result = books.filter((book) => {
    if (slugs && !slugs.includes(book.slug)) return false;
    // una estanteria que no existe no filtra (no deja la lista vacia)
    if (isShelf(shelf) && book.shelf !== shelf) return false;
    if (!query) return true;
    return normalize(`${book.title} ${book.author}`).includes(query);
  });

  const key = toSortKey(sort);
  if (key === "anio") return result.sort((a, b) => a.year - b.year);
  if (key === "paginas") return result.sort((a, b) => a.pages - b.pages);
  // por defecto, por titulo con las reglas del castellano
  return result.sort((a, b) => a.title.localeCompare(b.title, "es"));
}
