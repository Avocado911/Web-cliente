import { taskListSchema, taskSchema } from "../schemas/tarea.js";

// la URL base viene de .env: nada de URLs escritas en los componentes
const API_URL = import.meta.env.VITE_API_URL;

// helper comun: comprueba ok y distingue fallo de red de fallo HTTP
async function request(path, options) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, options);
  } catch {
    // fetch solo rechaza si no hay red o el servidor no responde
    throw new Error("No se pudo conectar con el servidor (¿esta json-server en marcha?)");
  }
  if (!response.ok) throw new Error(`El servidor respondio con error HTTP ${response.status}`);
  return response.json();
}

export async function obtenerTareas() {
  return taskListSchema.parse(await request("/tareas"));
}

export async function crearTarea(task) {
  return taskSchema.parse(
    await request("/tareas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(task),
    }),
  );
}

export async function borrarTarea(id) {
  await request(`/tareas/${id}`, { method: "DELETE" });
  return id;
}

// PATCH: solo se manda el campo que cambia
export async function actualizarEstado(id, estado) {
  return taskSchema.parse(
    await request(`/tareas/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ estado }),
    }),
  );
}
