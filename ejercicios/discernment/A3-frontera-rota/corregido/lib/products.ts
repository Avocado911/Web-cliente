// acceso al catalogo: solo se importa desde Server Components, asi que la clave nunca sale del servidor
// (sin el prefijo NEXT_PUBLIC_, Next no mete la variable en el bundle del navegador aunque alguien la importe)

const API_URL = 'https://dummyjson.com/products';

export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  thumbnail: string;
  images: string[];
};

function authHeaders() {
  return { Authorization: `Bearer ${process.env.STORE_API_KEY ?? ''}` };
}

// el catalogo cambia poco: se cachea una hora (ISR) y la home sale prerenderizada
export async function getProducts(): Promise<Product[]> {
  const res = await fetch(`${API_URL}?limit=12&select=id,title,price,thumbnail`, {
    headers: authHeaders(),
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`Catalogo: ${res.status}`);
  const data = await res.json();
  return data.products;
}

// null si el id no existe, para que la pagina llame a notFound() en vez de reventar
export async function getProduct(id: string): Promise<Product | null> {
  const res = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
    headers: authHeaders(),
    next: { revalidate: 3600 },
  });
  if (res.status === 404 || res.status === 400) return null;
  if (!res.ok) throw new Error(`Producto ${id}: ${res.status}`);
  return res.json();
}
