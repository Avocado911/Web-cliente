export type Post = { slug: string; title: string; excerpt: string; body: string };
export type Comment = { author: string; text: string; date: string };

const posts: Post[] = [
  {
    slug: "primeros-pasos-con-next",
    title: "Primeros pasos con Next.js",
    excerpt: "Crear el proyecto y entender las carpetas.",
    body: "Con create-next-app tenemos layout.tsx, page.tsx y globals.css listos. Cada carpeta dentro de app es una ruta.",
  },
  {
    slug: "server-vs-client",
    title: "Server Components frente a Client Components",
    excerpt: "Por defecto todo es servidor, el cliente solo donde hace falta.",
    body: "Un componente necesita ser cliente si usa estado, efectos o eventos del navegador. El resto se queda en el servidor y no envia JavaScript.",
  },
  {
    slug: "cache-y-revalidate",
    title: "Caché y revalidación",
    excerpt: "no-store, revalidate y la caché por defecto.",
    body: "revalidate permite regenerar una pagina cada cierto tiempo (ISR) sin volver a desplegar.",
  },
];

// los comentarios, igual que en las tareas, viven en globalThis
const store = globalThis as typeof globalThis & { __comments?: Map<string, Comment[]> };
if (!store.__comments) store.__comments = new Map();

// simula una consulta a base de datos con una espera corta
export async function getPosts(): Promise<Post[]> {
  await new Promise((r) => setTimeout(r, 300));
  return posts;
}

export async function getPost(slug: string): Promise<Post | null> {
  const all = await getPosts();
  return all.find((p) => p.slug === slug) ?? null;
}

export function getComments(slug: string): Comment[] {
  return store.__comments!.get(slug) ?? [];
}

export function addComment(slug: string, author: string, text: string): void {
  const list = getComments(slug);
  list.push({ author, text, date: new Date().toISOString() });
  store.__comments!.set(slug, list);
}
