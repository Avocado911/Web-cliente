"use server";

import { revalidatePath } from "next/cache";
import { addComment, getPost } from "@/lib/blog";

export type CommentState = { ok: boolean; message: string; author: string; text: string };

export async function sendComment(_prev: CommentState, formData: FormData): Promise<CommentState> {
  const slug = String(formData.get("slug") ?? "");
  const author = String(formData.get("author") ?? "").trim();
  const text = String(formData.get("text") ?? "").trim();
  await new Promise((r) => setTimeout(r, 500));

  // validacion en servidor: nunca me fio de lo que manda el navegador
  if (!(await getPost(slug))) return { ok: false, message: "El post no existe.", author, text };
  if (!author || !text) return { ok: false, message: "Nombre y comentario son obligatorios.", author, text };
  if (text.length > 300) return { ok: false, message: "Máximo 300 caracteres.", author, text };

  addComment(slug, author, text);
  revalidatePath(`/blog/${slug}`);
  return { ok: true, message: "Comentario publicado.", author: "", text: "" };
}
