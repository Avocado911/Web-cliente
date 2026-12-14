import Link from "next/link";
import { SHELVES, type Book } from "@/lib/types";
import BookCover from "./BookCover";
import FavoriteButton from "./FavoriteButton";

// tarjeta del catalogo: Server Component con una hoja de cliente (el favorito)
export default function BookCard({ book }: { book: Book }) {
  return (
    <article className="group relative flex flex-col gap-3 rounded-lg border border-line bg-panel/60 p-3 transition hover:border-arcane">
      <Link href={`/libros/${book.slug}`} className="flex flex-col gap-3">
        <BookCover book={book} />
        <div>
          <h3 className="font-serif text-lg leading-tight group-hover:text-gold">{book.title}</h3>
          <p className="text-sm text-mist">
            {book.author} · {book.year}
          </p>
        </div>
      </Link>
      <div className="mt-auto flex items-center justify-between text-xs text-mist">
        <span>{SHELVES[book.shelf]}</span>
        {/* solo viaja al cliente el slug (un string), nada de funciones */}
        <FavoriteButton slug={book.slug} compact />
      </div>
      {book.donated && (
        <span className="absolute right-2 top-2 rounded bg-gold px-2 py-0.5 text-xs font-semibold text-ink">
          Donado
        </span>
      )}
    </article>
  );
}
