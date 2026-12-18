import type { Metadata } from "next";

type Props = { params: Promise<{ id: string }> };

// ejercicio 7: metadata dinamica, tambien hay que hacer await a params
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Producto ${id}`,
    description: `Ficha del producto con id ${id}`,
  };
}

// ejercicio 3: en Next 16 params es una promesa, sin await no funciona
export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  return (
    <section>
      <h1 className="text-3xl font-bold">Producto {id}</h1>
      <p className="mt-2 text-slate-600">El id recibido en la url es: {id}</p>
    </section>
  );
}
