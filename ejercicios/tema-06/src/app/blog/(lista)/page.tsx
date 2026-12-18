import Link from "next/link";
import { getPosts } from "@/lib/blog";

// ejercicio 10: ISR, la pagina se regenera como mucho cada 60 segundos
export const revalidate = 60;

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <section>
      <h1 className="text-3xl font-bold">Mini-blog</h1>
      <ul className="mt-6 space-y-4">
        {posts.map((p) => (
          <li key={p.slug} className="rounded-lg border bg-white p-4">
            <Link href={`/blog/${p.slug}`} className="text-xl font-semibold text-indigo-600 hover:underline">
              {p.title}
            </Link>
            <p className="mt-1 text-slate-600">{p.excerpt}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
