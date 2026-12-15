import { describe, expect, it } from "vitest";
import { buildCatalogQuery, firstParam } from "./query";

describe("buildCatalogQuery", () => {
  it("sin nada que filtrar, URL limpia (ni siquiera el ?)", () => {
    expect(buildCatalogQuery({})).toBe("");
    expect(buildCatalogQuery({ q: "   ", sort: "titulo" })).toBe("");
  });

  it("recorta la búsqueda y omite el orden por defecto", () => {
    expect(buildCatalogQuery({ q: " dune ", sort: "titulo" })).toBe("?q=dune");
  });

  it("mantiene la estantería y codifica lo que no puede ir tal cual en una URL", () => {
    expect(buildCatalogQuery({ q: "drácula & co", shelf: "gotico", sort: "anio" })).toBe(
      "?q=dr%C3%A1cula+%26+co&estanteria=gotico&orden=anio",
    );
  });
});

describe("firstParam", () => {
  it("con una clave repetida (?q=a&q=b) se queda con la primera, como URLSearchParams.get()", () => {
    expect(firstParam(["a", "b"])).toBe("a");
    expect(firstParam("a")).toBe("a");
    expect(firstParam(undefined)).toBeUndefined();
  });
});
