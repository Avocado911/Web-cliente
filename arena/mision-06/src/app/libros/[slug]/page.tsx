import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import BookCover from "@/components/BookCover";
import DeleteBookButton from "@/components/DeleteBookButton";
import FavoriteButton from "@/components/FavoriteButton";
import WorkDetails from "@/components/WorkDetails";
import { getBook } from "@/lib/catalog";
import { SHELVES } from "@/lib/types";

// en Next 16 params es una promesa: hay que hacer await antes de leer slug
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const book = getBook(slug);
  // si no existe, el titulo lo pone not-found.tsx
  if (!book) return { title: "Libro no encontrado" };
  return { title: book.title, description: book.summary };
}

export default async function BookPage({ params }: Props) {
  const { slug } = await params;
  const book = getBook(slug);
  // corta el render aqui y pinta el not-found.tsx de esta carpeta, con estado 404
  if (!book) notFound();

  return (
    <article className="flex flex-col gap-8">
      <Link href="/libros" className="text-sm text-mist hover:text-vellum">
        ← Volver al catálogo
      </Link>

      <div className="grid gap-8 sm:grid-cols-[14rem_1fr]">
        <div className="mx-auto w-48 sm:w-full">
          <BookCover book={book} size="L" />
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-sm uppercase tracking-widest text-arcane">{SHELVES[book.shelf]}</p>
          <h1 className="font-serif text-4xl text-gold">{book.title}</h1>
          <p className="text-lg">{book.author}</p>
          <dl className="flex gap-6 text-sm text-mist">
            <div>
              <dt className="sr-only">Año</dt>
              <dd>{book.year < 0 ? `${-book.year} a. C.` : book.year}</dd>
            </div>
            <div>
              <dt className="sr-only">Páginas</dt>
              <dd>{book.pages} páginas</dd>
            </div>
            {book.donated && (
              <div>
                <dt className="sr-only">Origen</dt>
                <dd className="text-gold" title="Las donaciones son de demostración: se pierden al reiniciar el servidor">
                  Donado por un lector (demo)
                </dd>
              </div>
            )}
          </dl>
          <p className="max-w-prose leading-relaxed">{book.summary}</p>

          <div className="flex flex-wrap gap-3">
            <FavoriteButton slug={book.slug} />
            {book.donated && <DeleteBookButton slug={book.slug} title={book.title} />}
          </div>
        </div>
      </div>

      {/* los datos de OpenLibrary tardan: la ficha sale ya y esto llega despues (streaming) */}
      {book.olWork && (
        <Suspense
          fallback={
            <p className="animate-pulse text-mist" role="status">
              Consultando los archivos de OpenLibrary…
            </p>
          }
        >
          <WorkDetails olWork={book.olWork} />
        </Suspense>
      )}
    </article>
  );
}
