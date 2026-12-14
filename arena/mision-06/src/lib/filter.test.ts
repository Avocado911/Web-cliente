import { describe, expect, it } from "vitest";
import { filterBooks } from "./filter";
import type { Book } from "./types";

// tres libros a mano: con la semilla real los tests dependerian del catalogo
const books: Book[] = [
  { slug: "dracula", title: "Drácula", author: "Bram Stoker", year: 1897, pages: 384, shelf: "gotico", summary: "" },
  { slug: "dune", title: "Dune", author: "Frank Herbert", year: 1965, pages: 605, shelf: "ciencia-ficcion", summary: "" },
  { slug: "ficciones", title: "Ficciones", author: "Jorge Luis Borges", year: 1944, pages: 196, shelf: "clasicos", summary: "" },
];

const slugs = (list: Book[]) => list.map((book) => book.slug);

describe("filterBooks", () => {
  it("busca sin distinguir tildes ni mayúsculas", () => {
    expect(slugs(filterBooks(books, { q: "DRACULA" }))).toEqual(["dracula"]);
    expect(slugs(filterBooks(books, { q: "drácula" }))).toEqual(["dracula"]);
  });

  it("busca también por autor", () => {
    expect(slugs(filterBooks(books, { q: "borges" }))).toEqual(["ficciones"]);
  });

  it("una búsqueda de solo espacios no filtra nada", () => {
    expect(filterBooks(books, { q: "   " })).toHaveLength(3);
  });

  it("una estantería inventada se ignora en vez de vaciar la lista", () => {
    // si alguien escribe ?estanteria=cocina a mano, mejor todo que nada
    expect(filterBooks(books, { shelf: "cocina" })).toHaveLength(3);
    expect(slugs(filterBooks(books, { shelf: "gotico" }))).toEqual(["dracula"]);
  });

  it("combina búsqueda y estantería", () => {
    expect(filterBooks(books, { q: "dune", shelf: "gotico" })).toEqual([]);
  });

  it("ordena por año y por páginas", () => {
    expect(slugs(filterBooks(books, { sort: "anio" }))).toEqual(["dracula", "ficciones", "dune"]);
    expect(slugs(filterBooks(books, { sort: "paginas" }))).toEqual(["ficciones", "dracula", "dune"]);
  });

  it("no cambia el orden del array original (es una función pura)", () => {
    const copy = [...books];
    filterBooks(books, { sort: "anio" });
    expect(books).toEqual(copy);
  });
});
