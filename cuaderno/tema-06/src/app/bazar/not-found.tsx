import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-bold">Producto no encontrado</h1>
      <p className="mt-2 text-gray-600">Ese producto no está en el bazar.</p>
      <Link href="/bazar" className="mt-4 inline-block text-indigo-600 underline">Volver al bazar</Link>
    </main>
  );
}
