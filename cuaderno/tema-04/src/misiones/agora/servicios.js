import { z } from "zod";

const API = "https://jsonplaceholder.typicode.com";

export const messageSchema = z.object({
  id: z.number(),
  userId: z.number(),
  title: z.string(),
  body: z.string(),
});

// el muro es una lista de mensajes
export const esquemaMuro = z.array(messageSchema);

// version saboteada a proposito: id como string (la API devuelve numeros)
export const esquemaMuroRoto = z.array(messageSchema.extend({ id: z.string() }));

async function request(path, options) {
  const response = await fetch(`${API}${path}`, options);
  if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
  return response.json();
}

// la respuesta se valida: si la forma no coincide, falla pronto y claro
export async function obtenerMensajes({ saboteado = false } = {}) {
  const schema = saboteado ? esquemaMuroRoto : esquemaMuro;
  return schema.parse(await request("/posts?_limit=8"));
}

export async function publicarMensaje(message) {
  return request("/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...message, userId: 1 }),
  });
}

export async function borrarMensaje(id) {
  await request(`/posts/${id}`, { method: "DELETE" });
  return id;
}
