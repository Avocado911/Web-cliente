import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { addBook, getAllBooks } from "@/lib/catalog";
import { filterBooks } from "@/lib/filter";
import { bookInputSchema, fieldErrors } from "@/lib/schema";

// GET /api/libros?q=dune&estanteria=fantasia&orden=anio -> 200 { total, books }
// GET /api/libros?slugs=dune,solaris -> solo esos (los que existan)
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const slugs = params.get("slugs");
  const books = filterBooks(getAllBooks(), {
    q: params.get("q") ?? undefined,
    shelf: params.get("estanteria") ?? undefined,
    sort: params.get("orden") ?? undefined,
    slugs: slugs === null ? undefined : slugs.split(",").filter(Boolean),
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
