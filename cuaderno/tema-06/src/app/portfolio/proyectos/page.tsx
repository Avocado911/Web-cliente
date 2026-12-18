import type { Metadata } from "next";
import TarjetaProyecto from "@/components/TarjetaProyecto";
import { getProyectos } from "@/lib/proyectos";

export const metadata: Metadata = { title: "Proyectos" };

export default function ProyectosPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Proyectos</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {getProyectos().map((p) => (
          <TarjetaProyecto key={p.slug} proyecto={p} />
        ))}
      </div>
    </section>
  );
}
