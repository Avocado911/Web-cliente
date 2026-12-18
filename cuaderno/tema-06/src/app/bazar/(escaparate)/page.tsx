import Link from "next/link";
import { Suspense } from "react";
import OfertaDelDia from "@/components/OfertaDelDia";
import { getProductos } from "@/lib/bazar";

type Props = { searchParams: Promise<{ q?: string; orden?: string }> };

export const metadata = { title: "El bazar galáctico" };

export default async function BazarPage({ searchParams }: Props) {
  // en Next 16 searchParams tambien es una promesa. Leerlo hace la ruta dinamica (aqui se quiere)
  const { q = "", orden } = await searchParams;
  const productos = await getProductos(q);
  // reto: ?orden=precio ordena en el servidor sin mutar el array original
  const lista = orden === "precio" ? productos.toSorted((a, b) => a.price - b.price) : productos;

  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="text-3xl font-bold">El bazar galáctico 🛒</h1>

      {/* formulario GET clasico: el input necesita name="q" */}
      <form className="mt-4 flex gap-2">
        <input name="q" defaultValue={q} placeholder="Buscar productos" className="flex-1 rounded border px-3 py-2" />
        <button className="rounded bg-indigo-600 px-4 py-2 text-white">Buscar</button>
        <Link href={q ? `/bazar?q=${encodeURIComponent(q)}&orden=precio` : "/bazar?orden=precio"} className="self-center text-sm text-indigo-600 underline">
          Ordenar por precio
        </Link>
      </form>

      <div className="mt-4">
        <Suspense fallback={<p className="animate-pulse rounded border p-4 text-gray-500">Buscando la oferta del día…</p>}>
          <OfertaDelDia />
        </Suspense>
      </div>

      {lista.length === 0 ? (
        <p className="mt-6 text-gray-600">No hay resultados para «{q}».</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((p) => (
            <Link key={p.id} href={`/bazar/${p.id}`} className="rounded-lg border bg-white p-4 shadow-sm hover:shadow-md">
              {/* next/image queda fuera de la unidad: uso img normal */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.thumbnail} alt={p.title} className="mx-auto h-32 w-32 object-contain" />
              <h2 className="mt-2 font-semibold">{p.title}</h2>
              <p className="text-gray-600">{p.price} €</p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
