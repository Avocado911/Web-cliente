import Link from "next/link";

// se muestra cuando una pagina del blog llama a notFound()
export default function NotFound() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Este post no existe</h1>
      <Link href="/blog" className="mt-4 inline-block text-indigo-600 underline">
        Volver al blog
      </Link>
    </section>
  );
}
