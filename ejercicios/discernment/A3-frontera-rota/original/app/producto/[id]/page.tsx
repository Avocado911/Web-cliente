type Props = {
  params: { id: string };
};

export default async function ProductPage({ params }: Props) {
  const res = await fetch(`https://dummyjson.com/products/${params.id}`, {
    headers: { Authorization: `Bearer ${process.env.STORE_API_KEY}` },
  });
  const product = await res.json();

  return (
    <article className="product">
      <img src={product.images[0]} alt={product.title} />
      <div>
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <p className="price">{product.price} €</p>
        <p>Valoración: {product.rating} / 5</p>
      </div>
    </article>
  );
}
