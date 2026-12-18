import { z } from "zod";
import { taskSchema } from "../esquemas/tarea.js";

// la URL base sale de la variable de entorno; si falta uso jsonplaceholder (documentado en el README)
const API_URL = import.meta.env.VITE_API_URL ?? "https://jsonplaceholder.typicode.com";

// helper comun: comprueba ok y devuelve el JSON
async function request(path, options) {
  const response = await fetch(`${API_URL}${path}`, options);
  if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
  return response.json();
}

export async function obtenerTareas() {
  const data = await request("/todos?_limit=10");
  return z.array(taskSchema).parse(data);
}

export async function crearTarea(task) {
  const data = await request("/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...task, completed: false, userId: 1 }),
  });
  return data;
}

export async function borrarTarea(id) {
  await request(`/todos/${id}`, { method: "DELETE" });
  return id;
}
