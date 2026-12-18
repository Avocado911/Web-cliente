export type Producto = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  thumbnail: string;
};

const BASE = "https://dummyjson.com/products";

// lista o busqueda. revalidate 3600 (ISR de 1 h): el catalogo casi no cambia
export async function getProductos(q = ""): Promise<Producto[]> {
  const url = q ? `${BASE}/search?q=${encodeURIComponent(q)}` : `${BASE}?limit=12`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error("El bazar no responde");
  const data: { products: Producto[] } = await res.json();
  // la busqueda no admite limit igual que la lista: recorto a 12 yo
  return data.products.slice(0, 12);
}

// devuelve null si la API dice 404 (la pagina decide llamar a notFound()); otro fallo lanza
export async function getProducto(id: string): Promise<Producto | null> {
  const res = await fetch(`${BASE}/${encodeURIComponent(id)}`, { next: { revalidate: 3600 } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("El bazar no responde");
  return res.json();
}

// la oferta del dia cambia en cada visita: cache no-store (no tiene sentido guardarla)
export async function getOfertaDelDia(): Promise<Producto> {
  // espera artificial para que se vea el streaming
  await new Promise((r) => setTimeout(r, 2000));
  const id = (Math.floor(Date.now() / 1000) % 30) + 1;
  const res = await fetch(`${BASE}/${id}`, { cache: "no-store" });
  if (!res.ok) throw new Error("El bazar no responde");
  return res.json();
}
