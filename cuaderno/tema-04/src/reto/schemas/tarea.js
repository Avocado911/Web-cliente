import { z } from "zod";

export const STATES = ["pendiente", "en-curso", "hecha"];

// esquema del formulario: z.enum para el estado y z.coerce para las horas (el input da un string)
export const taskFormSchema = z.object({
  titulo: z.string().min(3, "El titulo necesita al menos 3 caracteres"),
  responsable: z.string().min(2, "Indica un responsable"),
  estado: z.enum(STATES, { error: "Elige un estado" }),
  horas: z.coerce
    .number({ error: "Las horas deben ser un numero" })
    .int("Usa horas enteras")
    .min(1, "Minimo 1 hora")
    .max(40, "Maximo 40 horas"),
});

// esquema de lo que devuelve la API: reutiliza el del formulario y anade el id
// json-server genera ids de texto, pero acepto tambien numeros por si acaso
export const taskSchema = taskFormSchema.extend({
  id: z.union([z.string(), z.number()]),
});

export const taskListSchema = z.array(taskSchema);
