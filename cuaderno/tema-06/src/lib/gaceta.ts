export type Articulo = { userId: number; id: number; title: string; body: string };
export type Comentario = { autor: string; texto: string; fecha: string };
export type EstadoComentario = { ok: boolean; mensaje: string; autor?: string; texto?: string };

const API = "https://jsonplaceholder.typicode.com/posts";

// portada: 10 articulos. revalidate 60 (ISR): la revista no cambia cada segundo,
// con un minuto de margen se ahorran peticiones a la API y la pagina sale de cache
export async function getArticulos(): Promise<Articulo[]> {
  const res = await fetch(`${API}?_limit=10`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error("La API de la gaceta no responde");
  return res.json();
}

// detalle: null si la API da 404 (la pagina llama a notFound())
export async function getArticulo(id: string): Promise<Articulo | null> {
  const res = await fetch(`${API}/${encodeURIComponent(id)}`, { next: { revalidate: 60 } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("La API de la gaceta no responde");
  return res.json();
}

// almacen de comentarios: Map por articulo, en globalThis
// ojo: en serverless (Vercel) puede perderse entre peticiones (limitacion conocida, ver README)
const store = globalThis as typeof globalThis & { __gaceta?: Map<string, Comentario[]> };
if (!store.__gaceta) store.__gaceta = new Map();

export function getComentarios(id: string): Comentario[] {
  return store.__gaceta!.get(id) ?? [];
}

export function anadirComentario(id: string, autor: string, texto: string): void {
  const lista = getComentarios(id);
  lista.push({ autor, texto, fecha: new Date().toISOString() });
  store.__gaceta!.set(id, lista);
}

export function contarComentarios(): { id: string; total: number }[] {
  return [...store.__gaceta!.entries()]
    .map(([id, lista]) => ({ id, total: lista.length }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 3);
}
