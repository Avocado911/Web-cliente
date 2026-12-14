import Link from "next/link";
import { getAllBooks } from "@/lib/catalog";
import { SHELF_IDS, SHELVES } from "@/lib/types";

// layout anidado de /libros: el menu de estanterias se queda montado al pasar
// del catalogo a una ficha y volver; solo cambia {children}
export default function BooksLayout({ children }: { children: React.ReactNode }) {
  const books = getAllBooks();

  return (
    <div className="grid gap-8 md:grid-cols-[13rem_1fr]">
      <aside aria-label="Estanterías">
        <h2 className="mb-3 font-serif text-xl text-gold">Estanterías</h2>
        <ul className="flex flex-wrap gap-2 md:flex-col md:gap-1">
          <li>
            <Link href="/libros" className="block rounded px-2 py-1 text-mist hover:bg-panel hover:text-vellum">
              Todas <span className="text-xs">({books.length})</span>
            </Link>
          </li>
          {SHELF_IDS.map((shelf) => (
            <li key={shelf}>
              <Link
                href={`/libros?estanteria=${shelf}`}
                className="block rounded px-2 py-1 text-mist hover:bg-panel hover:text-vellum"
              >
                {SHELVES[shelf]}{" "}
                <span className="text-xs">({books.filter((book) => book.shelf === shelf).length})</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
      <div>{children}</div>
    </div>
  );
}
