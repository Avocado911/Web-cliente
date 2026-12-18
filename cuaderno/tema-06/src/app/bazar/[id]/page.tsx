import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProducto } from "@/lib/bazar";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = await getProducto(id);
  // el titulo de la pestana es el nombre del producto
  return p ? { title: p.title, description: p.description } : { title: "Producto no encontrado" };
}

export default async function FichaPage({ params }: Props) {
  const { id } = await params;
  const p = await getProducto(id);
  if (!p) notFound();

  return (
    <main className="mx-auto max-w-3xl p-8">
      <Link href="/bazar" className="text-sm text-indigo-600 underline">← Volver al bazar</Link>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.thumbnail} alt={p.title} className="mt-4 h-48 w-48 object-contain" />
      <h1 className="text-3xl font-bold">{p.title}</h1>
      <p className="mt-1 text-gray-500">{p.category} · ⭐ {p.rating}</p>
      <p className="mt-4">{p.description}</p>
      <p className="mt-4 text-2xl font-semibold">{p.price} €</p>
    </main>
  );
}
