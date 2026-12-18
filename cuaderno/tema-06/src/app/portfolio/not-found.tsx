import Link from "next/link";

export default function NotFound() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Proyecto no encontrado</h1>
      <p className="mt-2 text-gray-600">Ese proyecto no existe en mi portfolio.</p>
      <Link href="/portfolio/proyectos" className="mt-4 inline-block text-indigo-600 underline">
        Volver a los proyectos
      </Link>
    </section>
  );
}
