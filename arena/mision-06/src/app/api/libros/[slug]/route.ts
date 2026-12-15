import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getBook, removeBook, updateBook } from "@/lib/catalog";
import { bookPatchSchema, fieldErrors } from "@/lib/schema";

// en Next 16 params es una promesa: sin await, slug seria undefined
type Context = { params: Promise<{ slug: string }> };

// GET /api/libros/dune -> 200 libro · 404 si no esta
export async function GET(_request: Request, { params }: Context) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) {
    return NextResponse.json({ error: "Ese libro no está en la biblioteca" }, { status: 404 });
  }
  return NextResponse.json(book);
}

// PATCH /api/libros/mi-libro -> 200 libro cambiado · 400 datos mal · 403 fondo original · 404 no esta
// PATCH y no PUT: solo llegan los campos que cambian, no el libro entero
export async function PATCH(request: Request, { params }: Context) {
  const { slug } = await params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "El cuerpo no es JSON válido" }, { status: 400 });
  }

  const parsed = bookPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Datos no válidos", fields: fieldErrors(parsed.error) },
      { status: 400 },
    );
  }

  const result = updateBook(slug, parsed.data);
  if (!result.ok && result.reason === "not-found") {
    return NextResponse.json({ error: "Ese libro no está en la biblioteca" }, { status: 404 });
  }
  if (!result.ok) {
    return NextResponse.json(
      { error: "Los libros del fondo original no se pueden cambiar" },
      { status: 403 },
    );
  }

  revalidatePath("/", "layout");
  return NextResponse.json(result.book);
}

// DELETE /api/libros/mi-libro -> 204 borrado · 403 fondo original · 404 no esta
export async function DELETE(_request: Request, { params }: Context) {
  const { slug } = await params;
  const result = removeBook(slug);

  if (result === "not-found") {
    return NextResponse.json({ error: "Ese libro no está en la biblioteca" }, { status: 404 });
  }
  if (result === "protected") {
    return NextResponse.json(
      { error: "Los libros del fondo original no se pueden retirar" },
      { status: 403 },
    );
  }

  revalidatePath("/", "layout");
  // 204 = hecho y sin cuerpo que devolver
  return new NextResponse(null, { status: 204 });
}
