import Link from "next/link";

// solo sale cuando la page llama a notFound(): un slug que no esta en el catalogo
export default function BookNotFound() {
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <p className="text-6xl" aria-hidden="true">📕</p>
      <h1 className="font-serif text-3xl text-gold">Ese libro no está en nuestras estanterías</h1>
      <p className="text-mist">Puede que lo hayan retirado o que el título de la URL esté mal escrito.</p>
      <div className="flex gap-3">
        <Link href="/libros" className="rounded-md bg-arcane px-4 py-2 font-semibold text-ink hover:bg-gold">
          Ver el catálogo
        </Link>
        <Link href="/donar" className="rounded-md border border-line px-4 py-2 hover:border-arcane">
          Donarlo
        </Link>
      </div>
    </div>
  );
}
