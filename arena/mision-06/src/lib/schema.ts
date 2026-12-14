import { z } from "zod";
import { SHELF_IDS } from "./types";

// el mismo esquema valida en el formulario (cliente) y en el POST del API
// (servidor): el cliente avisa antes, pero quien manda es el servidor
export const MAX_YEAR = new Date().getFullYear();

export const bookInputSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "El título necesita al menos 2 caracteres")
    .max(120, "Máximo 120 caracteres"),
  author: z
    .string()
    .trim()
    .min(2, "El autor necesita al menos 2 caracteres")
    .max(80, "Máximo 80 caracteres"),
  // z.coerce porque del formulario llega texto ("1984"), no numeros
  year: z.coerce
    .number({ message: "El año tiene que ser un número" })
    .int("El año tiene que ser entero")
    .min(-3000, "Demasiado antiguo incluso para esta biblioteca")
    .max(MAX_YEAR, "Ese libro aún no se ha escrito"),
  pages: z.coerce
    .number({ message: "Las páginas tienen que ser un número" })
    .int("Las páginas tienen que ser un número entero")
    .min(1, "Al menos una página")
    .max(5000, "Ningún libro del fondo pasa de 5000 páginas"),
  shelf: z.enum(SHELF_IDS, { message: "Elige una estantería" }),
  summary: z
    .string()
    .trim()
    .min(20, "Cuéntalo un poco más: mínimo 20 caracteres")
    .max(400, "Máximo 400 caracteres"),
});

export type BookInput = z.infer<typeof bookInputSchema>;

// errores de zod -> { campo: "mensaje" }, lo que pinta el formulario
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const field = String(issue.path[0] ?? "form");
    // me quedo con el primer error de cada campo
    errors[field] ??= issue.message;
  }
  return errors;
}
