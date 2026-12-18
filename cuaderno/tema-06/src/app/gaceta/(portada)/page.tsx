import Link from "next/link";
import { Suspense } from "react";
import MasComentados from "@/components/MasComentados";
import { getArticulos } from "@/lib/gaceta";

// el fetch de getArticulos lleva revalidate: 60 (justificacion en lib/gaceta.ts)
export default async function PortadaPage() {
  const articulos = await getArticulos();
  return (
    <section>
      <div className="mb-6">
        <Suspense fallback={<p className="animate-pulse rounded border p-4 text-gray-500">Cargando lo más comentado…</p>}>
          <MasComentados />
        </Suspense>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {articulos.map((a) => (
          <article key={a.id} className="border-t-2 border-stone-800 pt-3">
            <h2 className="font-serif text-xl font-bold capitalize">
              <Link href={`/gaceta/${a.id}`} className="hover:underline">{a.title}</Link>
            </h2>
            <p className="mt-1 line-clamp-3 text-stone-600">{a.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
