import { beforeEach, describe, expect, it, vi } from "vitest";
import { resetCatalog } from "@/lib/catalog";
import { DELETE, GET as getOne, PATCH } from "./[slug]/route";
import { GET, MAX_SLUGS, POST } from "./route";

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

  it("400 si ?slugs= trae más de la cuenta o algo que no puede ser un slug", async () => {
    const many = Array.from({ length: MAX_SLUGS + 1 }, (_, i) => `libro-${i}`).join(",");
    expect((await GET(new Request(`http://localhost/api/libros?slugs=${many}`))).status).toBe(400);
    // justo en el limite si vale
    const enough = Array.from({ length: MAX_SLUGS }, (_, i) => `libro-${i}`).join(",");
    expect((await GET(new Request(`http://localhost/api/libros?slugs=${enough}`))).status).toBe(200);
    for (const bad of ["Dune", "../etc", "dune--2", "-dune", "dra%CC%81cula"]) {
      expect((await GET(new Request(`http://localhost/api/libros?slugs=${bad}`))).status).toBe(400);
    }
  });
});

describe("PATCH /api/libros/[slug]", () => {
  function patch(slug: string, body: unknown) {
    return PATCH(
      new Request("http://localhost", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: typeof body === "string" ? body : JSON.stringify(body),
      }),
      ctx(slug),
    );
  }

  it("200 con el libro cambiado, solo en los campos enviados, y el cambio se queda", async () => {
    await post(donation);
    const res = await patch("los-dragones-del-eden", { pages: "300" });
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ pages: 300, year: 1977, author: "Carl Sagan" });
    const again = await getOne(new Request("http://localhost"), ctx("los-dragones-del-eden"));
    expect((await again.json()).pages).toBe(300);
  });

  it("400 con JSON roto, cuerpo vacío, un campo mal o el título (cambiaría el slug)", async () => {
    await post(donation);
    expect((await patch("los-dragones-del-eden", "{roto")).status).toBe(400);
    expect((await patch("los-dragones-del-eden", {})).status).toBe(400);

    const wrong = await patch("los-dragones-del-eden", { year: null });
    expect(wrong.status).toBe(400);
    expect((await wrong.json()).fields.year).toBeDefined();

    expect((await patch("los-dragones-del-eden", { title: "Otro título" })).status).toBe(400);
  });

  it("403 en el fondo original y 404 si no existe", async () => {
    expect((await patch("dune", { pages: 1 })).status).toBe(403);
    expect((await patch("el-necronomicon", { pages: 1 })).status).toBe(404);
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
