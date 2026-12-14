import Link from "next/link";
import BookCard from "@/components/BookCard";
import { getAllBooks } from "@/lib/catalog";
import { SHELF_IDS, SHELVES } from "@/lib/types";

// portada: Server Component sin nada dinamico -> se genera en el build (SSG)
// y se regenera cuando el API llama a revalidatePath al donar o retirar
export default function HomePage() {
  const books = getAllBooks();
  const donated = books.filter((book) => book.donated).reverse();
  // si nadie ha donado aun, se ensenan cuatro del fondo
  const highlights = (donated.length > 0 ? donated : books).slice(0, 4);
  const totalPages = books.reduce((sum, book) => sum + book.pages, 0);

  return (
    <div className="flex flex-col gap-12">
      <section className="flex flex-col gap-4 py-6 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-arcane">Servidor y cliente, unidos por fin</p>
        <h1 className="font-serif text-5xl text-gold sm:text-6xl">Biblioteca Arcana</h1>
        <p className="mx-auto max-w-2xl text-lg text-mist">
          La biblioteca de la M2 a la M4 cierra la saga en Next.js: {books.length} volúmenes y{" "}
          {totalPages.toLocaleString("es-ES")} páginas repartidos en {SHELF_IDS.length} estanterías.
          Busca, guarda los tuyos y dona los que falten.
        </p>
        <div className="flex justify-center gap-3">
          <Link href="/libros" className="rounded-md bg-arcane px-5 py-2 font-semibold text-ink hover:bg-gold">
            Entrar al catálogo
          </Link>
          <Link href="/donar" className="rounded-md border border-line px-5 py-2 hover:border-arcane">
            Donar un libro
          </Link>
        </div>
      </section>

      <section aria-labelledby="estanterias">
        <h2 id="estanterias" className="mb-4 font-serif text-2xl">Estanterías</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {SHELF_IDS.map((shelf) => {
            const count = books.filter((book) => book.shelf === shelf).length;
            return (
              <li key={shelf}>
                <Link
                  href={`/libros?estanteria=${shelf}`}
                  className="flex h-full flex-col rounded-lg border border-line bg-panel/60 p-4 hover:border-gold"
                >
                  <span className="font-serif text-lg">{SHELVES[shelf]}</span>
                  <span className="text-sm text-mist">{count} {count === 1 ? "libro" : "libros"}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="destacados">
        <h2 id="destacados" className="mb-4 font-serif text-2xl">
          {donated.length > 0 ? "Últimas donaciones" : "Del fondo original"}
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {highlights.map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      </section>
    </div>
  );
}
