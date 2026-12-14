import seed from "@/data/books.json";
import type { BookInput } from "./schema";
import { slugify } from "./slug";
import type { Book } from "./types";

// "base de datos" en memoria. Va en globalThis y no en un const del modulo
// porque Next empaqueta por separado paginas y Route Handlers: con un const
// cada uno tendria su copia y lo donado por el API no se veria en las paginas.
// Es efimera: se pierde al reiniciar el servidor (ver la Autopsia del README)
const store = globalThis as typeof globalThis & { __arcanaBooks?: Book[] };

function books(): Book[] {
  // ??= solo copia la semilla la primera vez
  return (store.__arcanaBooks ??= (seed as Book[]).map((book) => ({ ...book })));
}

export function getAllBooks(): Book[] {
  return [...books()];
}

export function getBook(slug: string): Book | undefined {
  return books().find((book) => book.slug === slug);
}

export type AddResult = { ok: true; book: Book } | { ok: false; reason: "duplicate" };

export function addBook(input: BookInput): AddResult {
  const slug = slugify(input.title);
  if (getBook(slug)) return { ok: false, reason: "duplicate" };
  const book: Book = { ...input, slug, donated: true };
  books().push(book);
  return { ok: true, book };
}

export type RemoveResult = "removed" | "not-found" | "protected";

export function removeBook(slug: string): RemoveResult {
  const list = books();
  const index = list.findIndex((book) => book.slug === slug);
  if (index === -1) return "not-found";
  // el fondo original no se puede borrar, solo lo donado
  if (!list[index].donated) return "protected";
  list.splice(index, 1);
  return "removed";
}

// solo para los tests: vuelve a la semilla
export function resetCatalog(): void {
  delete store.__arcanaBooks;
}
