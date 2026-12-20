import Link from 'next/link';
import { getProducts } from '../lib/products';

// pecados 1 y 4 arreglados: Server Component async que pide los datos en el servidor
// - la clave sale de process.env en el servidor, no de una constante en un fichero cliente
// - el HTML llega ya con los productos (nada de "Cargando..." ni fetch en useEffect)
export default async function HomePage() {
  const products = await getProducts();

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
