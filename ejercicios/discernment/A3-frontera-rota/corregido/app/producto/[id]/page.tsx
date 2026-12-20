import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProduct } from '../../../lib/products';

// pecado 3 arreglado: en Next 16 params es una Promise y hay que esperarla con await
type Props = {
  params: Promise<{ id: string }>;
};

// titulo de la pestaña con el nombre del producto (la misma peticion se reutiliza gracias a la cache de fetch)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);
  return { title: product?.title ?? 'Producto no encontrado' };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);
  // un id que no existe da 404 en vez de un 500 por leer images de undefined
  if (!product) notFound();

  return (
    <article className="product">
      <img src={product.images[0] ?? product.thumbnail} alt={product.title} />
      <div>
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <p className="price">{product.price} €</p>
        <p>Valoración: {product.rating} / 5</p>
      </div>
    </article>
  );
}
