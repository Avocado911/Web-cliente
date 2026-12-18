"use server";

import { revalidatePath } from "next/cache";
import { addTask } from "@/lib/tasks";

export type FormState = { ok: boolean; message: string; title: string };

// firma de useActionState: (estado anterior, formData)
export async function createTask(_prev: FormState, formData: FormData): Promise<FormState> {
  const title = String(formData.get("title") ?? "").trim();
  // pequena espera para poder ver el boton deshabilitado
  await new Promise((r) => setTimeout(r, 600));
  if (title.length < 3) {
    return { ok: false, message: "El título debe tener al menos 3 caracteres.", title };
  }
  addTask(title);
  revalidatePath("/tareas");
  return { ok: true, message: "Tarea añadida.", title: "" };
}
