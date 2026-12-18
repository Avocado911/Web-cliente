"use server";

import { revalidatePath } from "next/cache";
import { anadirVisita, validarVisita, type Estado } from "@/lib/visitas";

// la firma es (estadoAnterior, formData): useActionState llama asi, el orden importa
export async function firmar(_prev: Estado, formData: FormData): Promise<Estado> {
  const autor = String(formData.get("autor") ?? "");
  const mensaje = String(formData.get("mensaje") ?? "");
  // espera corta para que se vea "Firmando…" en el boton
  await new Promise((r) => setTimeout(r, 800));

  const datos = validarVisita(autor, mensaje);
  // devuelve los campos para reponerlos con defaultValue y no perder lo escrito
  if (!datos) return { ok: false, mensaje: "Campos obligatorios.", autor, texto: mensaje };

  await anadirVisita(datos.autor, datos.mensaje);
  revalidatePath("/visitas");
  return { ok: true, mensaje: "¡Firma registrada! 🖊️" };
}
