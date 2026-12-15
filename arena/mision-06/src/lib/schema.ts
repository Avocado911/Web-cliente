import { z } from "zod";
import { slugify } from "./slug";
import { SHELF_IDS } from "./types";

// el mismo esquema valida en el formulario (cliente) y en el POST del API
// (servidor): el cliente avisa antes, pero quien manda es el servidor

// se calcula en cada validacion: un servidor arrancado en diciembre
// tiene que aceptar libros del ano nuevo en enero sin reiniciarse
export function currentYear(): number {
  return new Date().getFullYear();
}

// numeros: del formulario llegan como texto ("1977") y por el API como numero.
// Nada de z.coerce: Number() convierte cualquier cosa (null -> 0, "" -> 0,
// "0x10" -> 16, [] -> 0), como un atoi a ciegas en C. Aqui se decide a mano
// que entra: un numero, un texto que sea un numero decimal y nada mas
function toNumber(value: unknown): unknown {
  if (typeof value === "number") return value;
  if (typeof value !== "string") return value; // null, true, [] -> que falle
  const text = value.trim();
  if (text === "") return undefined; // vacio = "falta"
  return /^-?\d+(\.\d+)?$/.test(text) ? Number(text) : Number.NaN;
}

// "Falta ..." si no viene; el otro mensaje si viene algo que no es un numero
const numberError = (missing: string, wrong: string) => ({
  error: (issue: { input?: unknown }) => (issue.input === undefined ? missing : wrong),
});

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
  year: z.preprocess(
    toNumber,
    z
      .number(numberError("Falta el año", "El año tiene que ser un número"))
      .int("El año tiene que ser entero")
      .min(-3000, "Demasiado antiguo incluso para esta biblioteca")
      .refine((year) => year <= currentYear(), "Ese libro aún no se ha escrito"),
  ),
  pages: z.preprocess(
    toNumber,
    z
      .number(numberError("Faltan las páginas", "Las páginas tienen que ser un número"))
      .int("Las páginas tienen que ser un número entero")
      .min(1, "Al menos una página")
      .max(5000, "Ningún libro del fondo pasa de 5000 páginas"),
  ),
  shelf: z.enum(SHELF_IDS, { message: "Elige una estantería" }),
  summary: text("el resumen", 20, 400),
});

export type BookInput = z.infer<typeof bookInputSchema>;

// PATCH: los mismos campos y reglas, pero todos opcionales y sin titulo.
// strict(): un campo que no existe (o el titulo, o el slug) es un 400 y no se
// ignora en silencio, para que quien llama sepa que ese cambio no se ha hecho
export const bookPatchSchema = bookInputSchema
  .omit({ title: true })
  .partial()
  .strict()
  .refine((changes) => Object.keys(changes).length > 0, { message: "No hay nada que cambiar" });

export type BookPatch = z.infer<typeof bookPatchSchema>;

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
