import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { addBook, getAllBooks } from "@/lib/catalog";
import { filterBooks } from "@/lib/filter";
import { bookInputSchema, fieldErrors } from "@/lib/schema";

// la estanteria personal pide a la vez lo guardado; mas de esto ya no es un
// uso normal y solo serviria para hacer trabajar al servidor de balde
export const MAX_SLUGS = 50;
// la forma que deja slugify(): minusculas, numeros y guiones sueltos
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// GET /api/libros?q=dune&estanteria=fantasia&orden=anio -> 200 { total, books }
// GET /api/libros?slugs=dune,solaris -> solo esos (los que existan) · 400 si la lista no vale
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const raw = params.get("slugs");
  let slugs: string[] | undefined;
  if (raw !== null) {
    slugs = raw.split(",").filter(Boolean);
    if (slugs.length > MAX_SLUGS) {
      return NextResponse.json({ error: `Como mucho ${MAX_SLUGS} libros por petición` }, { status: 400 });
    }
    // uno mal formado no puede existir: es un error de quien llama, no un "no esta"
    if (!slugs.every((slug) => SLUG.test(slug))) {
      return NextResponse.json({ error: "Algún slug no tiene un formato válido" }, { status: 400 });
    }
  }
  const books = filterBooks(getAllBooks(), {
    q: params.get("q") ?? undefined,
    shelf: params.get("estanteria") ?? undefined,
    sort: params.get("orden") ?? undefined,
    slugs,
  });
  return NextResponse.json({ total: books.length, books });
}

// POST /api/libros -> 201 creado · 400 datos mal · 409 ya existe
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    // request.json() lanza si el cuerpo no es JSON: es culpa del cliente, 400
    return NextResponse.json({ error: "El cuerpo no es JSON válido" }, { status: 400 });
  }

  // se valida otra vez aunque el formulario ya lo haga: al API se le puede
  // llamar con curl saltandose el formulario
  const parsed = bookInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Datos no válidos", fields: fieldErrors(parsed.error) },
      { status: 400 },
    );
  }

  const result = addBook(parsed.data);
  if (!result.ok) {
    return NextResponse.json(
      { error: "Ese libro ya está en la biblioteca", fields: { title: "Ya hay un libro con ese título" } },
      { status: 409 },
    );
  }

  // portada, menu lateral y catalogo cuentan libros: que se vuelvan a generar
  revalidatePath("/", "layout");

  return NextResponse.json(result.book, {
    status: 201,
    headers: { Location: `/api/libros/${result.book.slug}` },
  });
}
