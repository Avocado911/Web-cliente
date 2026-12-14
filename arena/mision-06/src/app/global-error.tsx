"use client";
// el error.tsx raiz no puede recoger un fallo del propio layout raiz (esta por
// debajo de el). Este lo sustituye entero, por eso lleva su <html> y su <body>
import "./globals.css";

type Props = { error: Error & { digest?: string }; retry: () => void };

export default function GlobalError({ error, retry }: Props) {
  return (
    <html lang="es">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
        <title>Error · Biblioteca Arcana</title>
        <p className="text-6xl" aria-hidden="true">🔥</p>
        <h1 className="font-serif text-3xl text-gold">La biblioteca entera se ha venido abajo</h1>
        {error.digest && <p className="text-xs text-mist">Código: {error.digest}</p>}
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-md bg-arcane px-4 py-2 font-semibold text-ink hover:bg-gold"
        >
          Reintentar
        </button>
      </body>
    </html>
  );
}
