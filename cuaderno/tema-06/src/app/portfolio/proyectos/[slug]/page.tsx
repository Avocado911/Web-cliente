import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProyecto } from "@/lib/proyectos";

type Props = { params: Promise<{ slug: string }> };

// un titulo distinto por proyecto, con description y openGraph (reto extra)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const proyecto = getProyecto(slug);
  if (!proyecto) return { title: "Proyecto no encontrado" };
  return {
    title: proyecto.titulo,
    description: proyecto.descripcion,
    openGraph: { title: proyecto.titulo, description: proyecto.descripcion, type: "article" },
  };
}

export default async function ProyectoPage({ params }: Props) {
  const { slug } = await params;
  const proyecto = getProyecto(slug);
  // slug inventado: se pinta portfolio/not-found.tsx
  if (!proyecto) notFound();

  return (
    <article>
      <h1 className="text-3xl font-bold">{proyecto.titulo}</h1>
      <p className="mt-1 text-sm text-gray-500">{proyecto.anio}</p>
      <p className="mt-4">{proyecto.descripcion}</p>
      <ul className="mt-4 flex gap-2 text-sm">
        {proyecto.tecnologias.map((t) => (
          <li key={t} className="rounded bg-indigo-50 px-2 py-1 text-indigo-700">{t}</li>
        ))}
      </ul>
    </article>
  );
}
