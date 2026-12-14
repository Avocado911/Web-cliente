"use client";
// consume el API propio desde el navegador: por cada favorito,
// GET /api/libros/[slug]. Un 404 es un libro que ya se retiro
import Link from "next/link";
import { useEffect, useState } from "react";
import { useFavorites } from "@/lib/favorites";
import type { Book } from "@/lib/types";
import BookCard from "./BookCard";

type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; books: Book[]; missing: string[] };

export default function MyShelf() {
  const { favorites, remove } = useFavorites();
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    if (favorites === null) return;
    // si cambian los favoritos a media carga, la respuesta vieja se descarta
    let cancelled = false;

    async function load(slugs: string[]) {
      try {
        const responses = await Promise.all(slugs.map((slug) => fetch(`/api/libros/${slug}`)));
        const books: Book[] = [];
        const missing: string[] = [];
        for (const [i, res] of responses.entries()) {
          if (res.ok) books.push(await res.json());
          else if (res.status === 404) missing.push(slugs[i]);
          else throw new Error(`El API respondió ${res.status}`);
        }
        if (!cancelled) setState({ status: "ready", books, missing });
      } catch (err) {
        if (!cancelled) {
          setState({ status: "error", message: err instanceof Error ? err.message : "Error de red" });
        }
      }
    }

    load(favorites);
    return () => {
      cancelled = true;
    };
  }, [favorites]);

  if (state.status === "loading") {
    return <p role="status" className="animate-pulse text-mist">Buscando tus libros…</p>;
  }
  if (state.status === "error") {
    return (
      <p role="alert" className="text-ember">
        No se ha podido cargar tu estantería: {state.message}
      </p>
    );
  }
  if (state.books.length === 0 && state.missing.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-line p-8 text-center text-mist">
        Aún no has guardado nada. Pulsa «☆ Guardar» en cualquier libro del{" "}
        <Link href="/libros" className="text-gold underline">catálogo</Link>.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {state.missing.length > 0 && (
        <div role="status" className="flex flex-wrap items-center gap-3 rounded-md border border-gold/40 p-3 text-sm">
          <span>
            {state.missing.length === 1 ? "Un libro guardado ya no está" : `${state.missing.length} libros guardados ya no están`}{" "}
            en la biblioteca.
          </span>
          <button type="button" onClick={() => remove(state.missing)} className="text-gold underline">
            Quitarlos de mi estantería
          </button>
        </div>
      )}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {state.books.map((book) => (
          <BookCard key={book.slug} book={book} />
        ))}
      </div>
    </div>
  );
}
