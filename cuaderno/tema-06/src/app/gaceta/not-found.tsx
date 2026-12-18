import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-12 text-center">
      <h1 className="font-serif text-4xl font-bold">Artículo no encontrado</h1>
      <p className="mt-2 text-stone-600">Esa página se ha perdido en la imprenta.</p>
      <Link href="/gaceta" className="mt-6 inline-block underline">Volver a la portada</Link>
    </section>
  );
}
