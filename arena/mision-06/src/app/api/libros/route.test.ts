import { beforeEach, describe, expect, it, vi } from "vitest";
import { resetCatalog } from "@/lib/catalog";
import { DELETE, GET as getOne } from "./[slug]/route";
import { GET, POST } from "./route";

// revalidatePath necesita el servidor de Next en marcha: fuera de el se simula.
// Es una frontera (la cache de Next), no la logica que se prueba
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

const donation = {
  title: "Los dragones del Edén",
  author: "Carl Sagan",
  year: 1977,
  pages: 263,
  shelf: "clasicos",
  summary: "Ensayo sobre la evolución de la inteligencia humana.",
};

function post(body: unknown) {
  return POST(
    new Request("http://localhost/api/libros", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

// los handlers dinamicos reciben params como promesa, igual que en Next 16
const ctx = (slug: string) => ({ params: Promise.resolve({ slug }) });

// cada test empieza con el catalogo de la semilla (el almacen vive en globalThis)
beforeEach(() => resetCatalog());

describe("POST /api/libros", () => {
  it("201 con el libro creado y su Location; después se puede pedir por su slug", async () => {
    const res = await post(donation);
    expect(res.status).toBe(201);
    expect(res.headers.get("Location")).toBe("/api/libros/los-dragones-del-eden");

    const again = await getOne(new Request("http://localhost"), ctx("los-dragones-del-eden"));
    expect(again.status).toBe(200);
    expect(await again.json()).toMatchObject({ author: "Carl Sagan", donated: true });
  });

  it("400 si el cuerpo no es JSON", async () => {
    const res = await post("{esto no es json");
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "El cuerpo no es JSON válido" });
  });

  it("400 con el error de cada campo si los datos no valen", async () => {
    const res = await post({ ...donation, pages: 0, shelf: "cocina" });
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(Object.keys(body.fields).sort()).toEqual(["pages", "shelf"]);
  });

  it("regresión: null, false o [] en el año no cuelan como año 0", async () => {
    // z.coerce hacia Number(null) === 0 y el libro se guardaba con year: 0
    for (const year of [null, false, []]) {
      const res = await post({ ...donation, year });
      expect(res.status).toBe(400);
      expect((await res.json()).fields).toHaveProperty("year");
    }
  });

  it("409 si el título ya está, aunque cambien tildes y mayúsculas", async () => {
    // "DRÁCULA" y "Drácula" dan el mismo slug: "dracula"
    const res = await post({ ...donation, title: "DRÁCULA" });
    expect(res.status).toBe(409);
  });
});

describe("GET /api/libros", () => {
  // se busca lo donado en el propio test: asi no depende de lo que haya en books.json
  it("filtra con los mismos parámetros que la página del catálogo", async () => {
    await post(donation);
    const res = await GET(new Request("http://localhost/api/libros?q=SAGAN&estanteria=clasicos"));
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.total).toBe(1);
    expect(body.books[0].slug).toBe("los-dragones-del-eden");
  });

  it("?slugs= devuelve solo los que existen (los que faltan, se retiraron)", async () => {
    await post(donation);
    const res = await GET(new Request("http://localhost/api/libros?slugs=los-dragones-del-eden,el-necronomicon"));
    const body = await res.json();
    expect(body.books.map((book: { slug: string }) => book.slug)).toEqual(["los-dragones-del-eden"]);
  });
});

describe("/api/libros/[slug]", () => {
  it("404 si el libro no existe", async () => {
    const res = await getOne(new Request("http://localhost"), ctx("el-necronomicon"));
    expect(res.status).toBe(404);
  });

  it("403 al intentar retirar un libro del fondo original, que sigue ahí", async () => {
    const res = await DELETE(new Request("http://localhost"), ctx("dune"));
    expect(res.status).toBe(403);
    expect((await getOne(new Request("http://localhost"), ctx("dune"))).status).toBe(200);
  });

  it("204 al retirar uno donado; la segunda vez ya es 404", async () => {
    await post(donation);
    const first = await DELETE(new Request("http://localhost"), ctx("los-dragones-del-eden"));
    expect(first.status).toBe(204);
    expect(first.body).toBeNull();

    const second = await DELETE(new Request("http://localhost"), ctx("los-dragones-del-eden"));
    expect(second.status).toBe(404);
  });
});
