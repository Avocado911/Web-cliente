import type { Metadata } from "next";
import Link from "next/link";
import TarjetaProyecto from "@/components/TarjetaProyecto";
import { getProyectos } from "@/lib/proyectos";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Portfolio de proyectos web de Alfredo Muñoz Ortiz.",
};

export default function PortfolioPage() {
  const destacados = getProyectos().slice(0, 2);
  return (
    <section>
      <h1 className="text-4xl font-bold">Operación Portfolio</h1>
      <p className="mt-2 text-gray-600">Estudiante de Ingeniería del Software. Estos son mis proyectos destacados.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {destacados.map((p) => (
          <TarjetaProyecto key={p.slug} proyecto={p} />
        ))}
      </div>
      <Link href="/portfolio/proyectos" className="mt-6 inline-block text-indigo-600 underline">
        Ver todos los proyectos
      </Link>
    </section>
  );
}
