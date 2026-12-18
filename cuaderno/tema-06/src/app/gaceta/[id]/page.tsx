import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Comentarios from "@/components/Comentarios";
import { getArticulo, getComentarios } from "@/lib/gaceta";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const a = await getArticulo(id);
  return a ? { title: a.title, description: a.body.slice(0, 120) } : { title: "Artículo no encontrado" };
}

export default async function ArticuloPage({ params }: Props) {
  const { id } = await params;
  const articulo = await getArticulo(id);
  // 404 de la API: se pinta gaceta/not-found.tsx
  if (!articulo) notFound();
  const comentarios = getComentarios(id);

  return (
    <article>
      <h1 className="font-serif text-4xl font-bold capitalize">{articulo.title}</h1>
      <p className="mt-4 text-lg leading-relaxed">{articulo.body}</p>

      <h2 className="mt-10 text-xl font-semibold">Comentarios ({comentarios.length})</h2>
      <ul className="mt-2 space-y-2">
        {comentarios.map((c) => (
          <li key={c.fecha + c.autor} className="rounded border bg-white p-3">
            <strong>{c.autor}</strong>
            <p>{c.texto}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <Comentarios id={id} />
      </div>
    </article>
  );
}
