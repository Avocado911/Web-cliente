import Link from "next/link";
import type { Proyecto } from "@/lib/proyectos";

// reto extra: tarjeta reutilizable. Sin directiva: es Server Component
export default function TarjetaProyecto({ proyecto }: { proyecto: Proyecto }) {
  return (
    <article className="rounded-lg border bg-white p-5 shadow-sm hover:shadow-md">
      <h2 className="text-lg font-semibold">
        <Link href={`/portfolio/proyectos/${proyecto.slug}`} className="text-indigo-600 hover:underline">
          {proyecto.titulo}
        </Link>
      </h2>
      <p className="mt-1 text-gray-600">{proyecto.descripcion}</p>
      <ul className="mt-3 flex flex-wrap gap-2 text-xs">
        {proyecto.tecnologias.map((t) => (
          <li key={t} className="rounded bg-indigo-50 px-2 py-1 text-indigo-700">{t}</li>
        ))}
      </ul>
    </article>
  );
}
