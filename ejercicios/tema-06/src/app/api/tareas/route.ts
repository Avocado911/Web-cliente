import { addTask, listTasks } from "@/lib/tasks";

// ejercicio 9: GET devuelve las tareas en JSON
export async function GET() {
  return Response.json(listTasks());
}

// POST valida a mano y devuelve 400 si falta el titulo, 201 si se crea
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "JSON no válido" }, { status: 400 });
  }
  const title = typeof body === "object" && body !== null && "title" in body ? String((body as { title: unknown }).title).trim() : "";
  if (!title) {
    return Response.json({ error: "El campo title es obligatorio" }, { status: 400 });
  }
  return Response.json(addTask(title), { status: 201 });
}
