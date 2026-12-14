// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { readFavorites, writeFavorites } from "./favorites";

beforeEach(() => localStorage.clear());

describe("readFavorites", () => {
  it("sin nada guardado, estantería vacía", () => {
    expect(readFavorites()).toEqual([]);
  });

  it("lee lo que escribe writeFavorites", () => {
    writeFavorites(["dune", "solaris"]);
    expect(readFavorites()).toEqual(["dune", "solaris"]);
  });

  it("con basura en localStorage no revienta la página", () => {
    // otra version de la app, una extension o el usuario desde DevTools
    localStorage.setItem("arcana-estanteria", "{esto no es json");
    expect(readFavorites()).toEqual([]);
    localStorage.setItem("arcana-estanteria", '{"dune": true}');
    expect(readFavorites()).toEqual([]);
    localStorage.setItem("arcana-estanteria", '["dune", 42, null]');
    expect(readFavorites()).toEqual(["dune"]);
  });
});
