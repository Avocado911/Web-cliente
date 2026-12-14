import { coverUrl } from "@/lib/openlibrary";
import type { Book } from "@/lib/types";

// portada de OpenLibrary o, para los donados, una "encuadernacion" con el titulo
export default function BookCover({ book, size = "M" }: { book: Book; size?: "M" | "L" }) {
  if (book.coverId) {
    return (
      // <img> normal: next/image queda fuera del temario de la U6
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={coverUrl(book.coverId, size)}
        alt={`Portada de ${book.title}`}
        loading="lazy"
        className="aspect-[2/3] w-full rounded-md object-cover shadow-lg shadow-black/40"
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`Portada de ${book.title}`}
      className="flex aspect-[2/3] w-full flex-col justify-between rounded-md border border-gold/40 bg-gradient-to-b from-arcane/40 to-panel p-3 shadow-lg shadow-black/40"
    >
      <span className="font-serif text-lg leading-tight text-vellum">{book.title}</span>
      <span className="text-xs text-gold">{book.author}</span>
    </div>
  );
}
