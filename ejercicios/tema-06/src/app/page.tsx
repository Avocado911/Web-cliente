import Link from "next/link";

// ejercicio 1: la pagina de inicio muestra mi nombre con estilos Tailwind.
// estructura: layout.tsx envuelve todo, page.tsx es la ruta "/" y globals.css
// tiene el @import de Tailwind (los tres viven en src/app/)
const exercises = [
  { n: 1, href: "/", title: "Proyecto base (esta pagina)" },
  { n: 2, href: "/sobre-mi", title: "Enrutamiento por ficheros (/sobre-mi, /contacto, /proyectos)" },
  { n: 3, href: "/productos", title: "Ruta dinámica /productos/[id]" },
  { n: 4, href: "/dashboard", title: "Server vs Client: Reloj" },
  { n: 5, href: "/usuarios", title: "Data fetching y caché" },
  { n: 6, href: "/usuarios", title: "Streaming (Suspense + loading.tsx en /usuarios)" },
  { n: 7, href: "/productos/1", title: "Metadatos y SEO (generateMetadata)" },
  { n: 8, href: "/tareas", title: "Server Action + formulario" },
  { n: 9, href: "/tareas-api", title: "Route Handler /api/tareas consumido desde cliente" },
  { n: 10, href: "/blog", title: "Proyecto integrador: mini-blog" },
];

export default function Home() {
  return (
    <section>
      <h1 className="text-4xl font-bold tracking-tight text-indigo-700">Alfredo Muñoz Ortiz</h1>
      <p className="mt-2 text-slate-600">Web Development I · Unidad 6 · Next.js 16</p>
      <ol className="mt-8 space-y-2">
        {exercises.map((e) => (
          <li key={e.n}>
            <Link href={e.href} className="text-indigo-600 hover:underline">
              Ejercicio {e.n}
            </Link>{" "}
            <span className="text-slate-600">· {e.title}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
