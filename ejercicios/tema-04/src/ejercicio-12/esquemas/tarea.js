import { z } from "zod";

// forma de una tarea que devuelve la API
export const taskSchema = z.object({
  id: z.number(),
  title: z.string(),
  completed: z.boolean(),
});

// esquema del formulario de alta
export const newTaskSchema = z.object({
  title: z.string().min(3, "El titulo necesita al menos 3 caracteres").max(100, "Maximo 100 caracteres"),
});
