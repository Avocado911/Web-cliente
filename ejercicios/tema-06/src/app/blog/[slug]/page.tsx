import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getComments, getPost } from "@/lib/blog";
import CommentForm from "./CommentForm";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post no encontrado" };
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  // slug inexistente: Next pinta el not-found.tsx mas cercano con estado 404
  if (!post) notFound();
  const comments = getComments(slug);

  return (
    <article>
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p className="mt-4">{post.body}</p>

      <h2 className="mt-8 text-xl font-semibold">Comentarios ({comments.length})</h2>
      <ul className="mt-2 space-y-2">
        {comments.map((c) => (
          <li key={c.date + c.author} className="rounded border bg-white p-3">
            <strong>{c.author}</strong>
            <p>{c.text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <CommentForm slug={slug} />
      </div>
    </article>
  );
}
