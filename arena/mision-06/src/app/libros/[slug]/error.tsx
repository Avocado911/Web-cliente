"use client";
// error.tsx siempre es de cliente: es un error boundary de React y necesita
// estado para volver a intentarlo. retry() (Next 16.3+) vuelve a pedir el
// segmento al servidor; reset() solo repintaria lo que ya habia
import Link from "next/link";

type Props = { error: Error & { digest?: string }; retry: () => void };

export default function BookError({ error, retry }: Props) {
  return (
    <div role="alert" className="flex flex-col items-center gap-4 py-16 text-center">
      <p className="text-6xl" aria-hidden="true">🕯️</p>
      <h1 className="font-serif text-3xl text-gold">Los archivos no responden</h1>
      <p className="max-w-md text-mist">
        No se ha podido consultar OpenLibrary para esta ficha. Suele ser pasajero.
      </p>
      {/* en produccion Next oculta el mensaje real; el digest sirve para buscarlo en los logs */}
      {error.digest && <p className="text-xs text-mist">Código: {error.digest}</p>}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-md bg-arcane px-4 py-2 font-semibold text-ink hover:bg-gold"
        >
          Reintentar
        </button>
        <Link href="/libros" className="rounded-md border border-line px-4 py-2 hover:border-arcane">
          Volver al catálogo
        </Link>
      </div>
    </div>
  );
}
