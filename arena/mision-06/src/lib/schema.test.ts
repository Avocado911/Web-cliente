import { describe, expect, it } from "vitest";
import { bookInputSchema, fieldErrors, MAX_YEAR } from "./schema";
import { slugify } from "./slug";

// lo que manda el formulario: todo texto
const valid = {
  title: "  Los dragones del Edén ",
  author: "Carl Sagan",
  year: "1977",
  pages: "263",
  shelf: "clasicos",
  summary: "Ensayo sobre la evolución de la inteligencia humana.",
};

function errorsOf(input: object) {
  const result = bookInputSchema.safeParse(input);
  return result.success ? {} : fieldErrors(result.error);
}

describe("bookInputSchema", () => {
  it("acepta un libro correcto, recorta espacios y convierte los números", () => {
    const result = bookInputSchema.parse(valid);
    expect(result.title).toBe("Los dragones del Edén");
    expect(result.year).toBe(1977);
    expect(result.pages).toBe(263);
  });

  it("un año vacío es un error, no el año 0", () => {
    // Number("") === 0: sin el preprocess esto pasaba la validacion
    expect(errorsOf({ ...valid, year: "" })).toHaveProperty("year");
  });

  it("el año actual vale y el siguiente no", () => {
    expect(errorsOf({ ...valid, year: String(MAX_YEAR) })).toEqual({});
    expect(errorsOf({ ...valid, year: String(MAX_YEAR + 1) }).year).toMatch(/aún no se ha escrito/);
  });

  it("rechaza páginas en 0 o con decimales", () => {
    expect(errorsOf({ ...valid, pages: "0" })).toHaveProperty("pages");
    expect(errorsOf({ ...valid, pages: "12.5" })).toHaveProperty("pages");
  });

  it("un título de solo espacios no cuenta como título", () => {
    expect(errorsOf({ ...valid, title: "     " })).toHaveProperty("title");
  });

  it("regresión: un título sin letras ni números se rechaza (su slug saldría vacío)", () => {
    // "!!" pasaba el minimo de 2 caracteres y el libro acababa en /libros/ con slug ""
    expect(errorsOf({ ...valid, title: "¡¿!?" }).title).toMatch(/letras o números/);
  });

  it("una estantería que no existe no se acepta", () => {
    expect(errorsOf({ ...valid, shelf: "cocina" }).shelf).toBe("Elige una estantería");
  });

  it("si faltan campos, avisa en castellano de cada uno", () => {
    const errors = errorsOf({});
    expect(Object.keys(errors).sort()).toEqual(["author", "pages", "shelf", "summary", "title", "year"]);
    expect(errors.author).toBe("Falta el autor");
  });
});

describe("slugify", () => {
  it("quita tildes y la ñ pasa a n", () => {
    expect(slugify("Cien años de soledad")).toBe("cien-anos-de-soledad");
  });

  it("junta espacios y signos en un solo guion y no los deja en los bordes", () => {
    expect(slugify("  ¿Sueñan los androides... con ovejas eléctricas?  ")).toBe(
      "suenan-los-androides-con-ovejas-electricas",
    );
  });

  it("un título solo de signos da un slug vacío", () => {
    expect(slugify("¡¿...?!")).toBe("");
  });
});
