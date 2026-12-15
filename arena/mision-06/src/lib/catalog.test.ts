import { beforeEach, describe, expect, it } from "vitest";
import { addBook, getAllBooks, getBook, removeBook, resetCatalog, updateBook } from "./catalog";

const donation = {
  title: "Los dragones del Edén",
  author: "Carl Sagan",
  year: 1977,
  pages: 263,
  shelf: "clasicos" as const,
  summary: "Ensayo sobre la evolución de la inteligencia humana.",
};

// el almacen vive en globalThis: cada test parte de la semilla
beforeEach(() => resetCatalog());

describe("catalog", () => {
  it("getAllBooks da una copia: cambiar la lista no toca el catálogo", () => {
    const before = getAllBooks().length;
    getAllBooks().pop();
    expect(getAllBooks()).toHaveLength(before);
  });

  it("addBook saca el slug del título y marca el libro como donado", () => {
    const result = addBook(donation);
    expect(result).toEqual({ ok: true, book: expect.objectContaining({ slug: "los-dragones-del-eden", donated: true }) });
    expect(getBook("los-dragones-del-eden")?.author).toBe("Carl Sagan");
  });

  it("addBook no repite: el mismo título con otras tildes y mayúsculas es duplicado", () => {
    addBook(donation);
    expect(addBook({ ...donation, title: "LOS DRAGONES DEL EDEN" })).toEqual({ ok: false, reason: "duplicate" });
  });

  it("removeBook: el fondo original está protegido y lo donado se retira una sola vez", () => {
    const original = getAllBooks().find((book) => !book.donated)!;
    expect(removeBook(original.slug)).toBe("protected");
    expect(getBook(original.slug)).toBeDefined();

    addBook(donation);
    expect(removeBook("los-dragones-del-eden")).toBe("removed");
    expect(removeBook("los-dragones-del-eden")).toBe("not-found");
  });

  it("updateBook cambia solo los campos que llegan y respeta el fondo original", () => {
    addBook(donation);
    const result = updateBook("los-dragones-del-eden", { pages: 300 });
    expect(result.ok && result.book).toMatchObject({ pages: 300, year: 1977, title: donation.title });

    const original = getAllBooks().find((book) => !book.donated)!;
    expect(updateBook(original.slug, { pages: 1 })).toEqual({ ok: false, reason: "protected" });
    expect(updateBook("no-existe", { pages: 1 })).toEqual({ ok: false, reason: "not-found" });
  });

  it("resetCatalog vuelve a la semilla y lo donado desaparece", () => {
    addBook(donation);
    resetCatalog();
    expect(getBook("los-dragones-del-eden")).toBeUndefined();
  });
});
