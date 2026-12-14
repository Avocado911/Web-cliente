import type { Metadata } from "next";
import Link from "next/link";
import BookCard from "@/components/BookCard";
import SearchBox from "@/components/SearchBox";
import { getAllBooks } from "@/lib/catalog";
import { filterBooks, isShelf, toSortKey } from "@/lib/filter";
import { firstParam } from "@/lib/query";
import { SHELVES } from "@/lib/types";

// (listado) es un grupo: no cambia la URL (/libros), pero deja su loading.tsx
// fuera de /libros/[slug]. Si no, una ficha que no existe empezaria a enviarse
// con estado 200 y el esqueleto antes de saber que es un 404 (la trampa del tema 6)

// cada parametro puede llegar como array si la clave se repite en la URL
type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const estanteria = firstParam((await searchParams).estanteria);
  return { title: isShelf(estanteria) ? SHELVES[estanteria] : "Catálogo" };
}

// leer searchParams hace la pagina dinamica (se pinta en cada peticion, SSR):
// el filtro se aplica en el servidor y al navegador llega la lista ya filtrada
export default async function CatalogPage({ searchParams }: Props) {
  const params = await searchParams;
  const q = firstParam(params.q) ?? "";
  const estanteria = firstParam(params.estanteria);
  const orden = toSortKey(firstParam(params.orden));
  const books = filterBooks(getAllBooks(), { q, shelf: estanteria, sort: orden });
  const shelf = isShelf(estanteria) ? estanteria : undefined;

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-serif text-4xl text-gold">{shelf ? SHELVES[shelf] : "Catálogo completo"}</h1>
        <p className="text-mist" aria-live="polite">
          {books.length} {books.length === 1 ? "libro" : "libros"}
          {q && <> para «{q}»</>}
        </p>
      </header>

      <SearchBox initialQuery={q} initialSort={orden} shelf={shelf} />

      {books.length === 0 ? (
        <p className="rounded-lg border border-dashed border-line p-8 text-center text-mist">
          Ni en los sótanos hay nada con ese nombre. Prueba con otra búsqueda o{" "}
          <Link href="/donar" className="text-gold underline">dónalo tú</Link>.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {books.map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}
