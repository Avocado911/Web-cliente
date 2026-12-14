import { z } from "zod";
import { slugify } from "./slug";
import { SHELF_IDS } from "./types";

// el mismo esquema valida en el formulario (cliente) y en el POST del API
// (servidor): el cliente avisa antes, pero quien manda es el servidor
export const MAX_YEAR = new Date().getFullYear();

// del formulario llega texto: "" tiene que ser "falta", no el numero 0
// (Number("") es 0 y z.coerce lo daria por bueno)
const emptyToUndefined = (value: unknown) =>
  typeof value === "string" && value.trim() === "" ? undefined : value;

// texto obligatorio con mensajes propios (si falta, zod diria "Invalid input")
const text = (label: string, min: number, max: number) =>
  z
    .string({ message: `Falta ${label}` })
    .trim()
    // vacio (o solo espacios) es "falta", no "demasiado corto"
    .min(1, `Falta ${label}`)
    .min(min, `${label[0].toUpperCase()}${label.slice(1)}: mínimo ${min} caracteres`)
    .max(max, `Máximo ${max} caracteres`);

export const bookInputSchema = z.object({
  // el slug sale del titulo: si no tiene ni una letra ni un numero, quedaria vacio
  title: text("el título", 2, 120).refine((title) => slugify(title) !== "", {
    message: "El título necesita letras o números",
  }),
  author: text("el autor", 2, 80),
  // z.coerce porque del formulario llega texto ("1984"); el API manda numeros
  year: z.preprocess(
    emptyToUndefined,
    z.coerce
      .number({ message: "El año tiene que ser un número" })
      .int("El año tiene que ser entero")
      .min(-3000, "Demasiado antiguo incluso para esta biblioteca")
      .max(MAX_YEAR, "Ese libro aún no se ha escrito"),
  ),
  pages: z.preprocess(
    emptyToUndefined,
    z.coerce
      .number({ message: "Las páginas tienen que ser un número" })
      .int("Las páginas tienen que ser un número entero")
      .min(1, "Al menos una página")
      .max(5000, "Ningún libro del fondo pasa de 5000 páginas"),
  ),
  shelf: z.enum(SHELF_IDS, { message: "Elige una estantería" }),
  summary: text("el resumen", 20, 400),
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
