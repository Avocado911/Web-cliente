"use server";

import { revalidatePath } from "next/cache";
import { anadirComentario, getArticulo, type EstadoComentario } from "@/lib/gaceta";

export async function comentar(_prev: EstadoComentario, formData: FormData): Promise<EstadoComentario> {
  const id = String(formData.get("id") ?? "");
  const autor = String(formData.get("autor") ?? "").trim();
  const texto = String(formData.get("texto") ?? "").trim();
  await new Promise((r) => setTimeout(r, 600));

  // validacion en servidor, el navegador no es de fiar
  if (!(await getArticulo(id))) return { ok: false, mensaje: "El artículo no existe.", autor, texto };
  if (!autor || !texto) return { ok: false, mensaje: "Nombre y comentario son obligatorios.", autor, texto };
  if (texto.length > 300) return { ok: false, mensaje: "Máximo 300 caracteres.", autor, texto };

  anadirComentario(id, autor, texto);
  revalidatePath(`/gaceta/${id}`);
  return { ok: true, mensaje: "Comentario publicado." };
}
