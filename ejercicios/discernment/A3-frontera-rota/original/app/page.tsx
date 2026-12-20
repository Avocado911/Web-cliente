'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const API_URL = 'https://dummyjson.com/products?limit=12&select=id,title,price,thumbnail';
const API_KEY = 'nebulashop-demo-key-NO-REAL-7f3a9c';

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
};

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL, {
      headers: { Authorization: `Bearer ${API_KEY}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Cargando productos...</p>;
  }

  return (
    <section>
      <h1>Catálogo</h1>
      <ul className="grid">
        {products.map((product) => (
          <li key={product.id}>
            <Link href={`/producto/${product.id}`} className="card">
              <img src={product.thumbnail} alt={product.title} />
              <h2>{product.title}</h2>
              <p className="price">{product.price} €</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
