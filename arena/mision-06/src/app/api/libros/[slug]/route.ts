import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getBook, removeBook } from "@/lib/catalog";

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
