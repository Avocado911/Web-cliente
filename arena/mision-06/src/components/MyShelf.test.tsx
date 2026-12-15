// @vitest-environment jsdom
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { readFavorites, writeFavorites } from "@/lib/favorites";
import type { Book } from "@/lib/types";
import MyShelf from "./MyShelf";

const book = (slug: string, title: string): Book => ({
  slug,
  title,
  author: "Autor",
  year: 1965,
  pages: 100,
  shelf: "fantasia",
  summary: "Resumen de prueba",
});

// respuesta del API que el test resuelve cuando quiere (para ordenar las llegadas)
function deferred() {
  let resolve!: (books: Book[]) => void;
  const promise = new Promise<Book[]>((r) => (resolve = r));
  return {
    resolve,
    response: promise.then((books) => ({ ok: true, status: 200, json: async () => ({ total: books.length, books }) })),
  };
}

beforeEach(() => localStorage.clear());

describe("MyShelf", () => {
  it("sin nada guardado no pregunta al API y lo explica", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<MyShelf />);

    expect(await screen.findByText(/aún no has guardado nada/i)).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("lo que el API ya no devuelve se avisa y se puede quitar de la estantería", async () => {
    writeFavorites(["dune", "retirado"]);
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ total: 1, books: [book("dune", "Dune")] }) });
    vi.stubGlobal("fetch", fetchMock);
    const user = userEvent.setup();
    render(<MyShelf />);

    expect(await screen.findByRole("heading", { name: "Dune" })).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith("/api/libros?slugs=dune,retirado");
    expect(screen.getByText(/un libro guardado ya no está/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /quitarlos de mi estantería/i }));
    expect(readFavorites()).toEqual(["dune"]);
  });

  it("si los favoritos cambian a media carga, la respuesta vieja se descarta aunque llegue la última", async () => {
    writeFavorites(["dune"]);
    const old = deferred();
    const fresh = deferred();
    vi.stubGlobal("fetch", vi.fn().mockReturnValueOnce(old.response).mockReturnValueOnce(fresh.response));
    render(<MyShelf />);

    // otra pestana o un boton cambia la estanteria antes de que conteste el API
    act(() => writeFavorites(["solaris"]));
    await act(async () => fresh.resolve([book("solaris", "Solaris")]));
    await act(async () => old.resolve([book("dune", "Dune")]));

    expect(screen.getByRole("heading", { name: "Solaris" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Dune" })).not.toBeInTheDocument();
  });

  it("si el API falla, lo dice en vez de enseñar una estantería vacía", async () => {
    writeFavorites(["dune"]);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 500, json: async () => ({}) }));
    render(<MyShelf />);

    expect(await screen.findByRole("alert")).toHaveTextContent("500");
  });
});
