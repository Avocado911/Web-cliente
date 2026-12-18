import { z } from "zod";

export const LEVELS = ["principiante", "intermedia", "avanzada"];
export const LANGUAGES = ["JavaScript", "Python", "C", "Java", "Rust"];

export const registrationSchema = z
  .object({
    nombre: z.string().min(2, "El nombre es demasiado corto"),
    email: z.email("Email no valido"),
    nivel: z.enum(LEVELS, { error: "Elige un nivel" }),
    lenguajes: z.array(z.string()).min(1, "Elige al menos un lenguaje"),
    // URL opcional: o una URL valida o el string vacio que deja el input sin tocar
    github: z.url("Escribe una URL valida (https://github.com/usuario)").optional().or(z.literal("")),
    tallaCamiseta: z.enum(["S", "M", "L", "XL"], { error: "Elige una talla" }),
    aceptaNormas: z.literal(true, { error: "Debes aceptar las normas" }),
  })
  // validacion cruzada: nivel avanzada => github obligatorio. El refine ve el objeto entero
  // y cuelgo el error del campo github con path.
  .refine((d) => d.nivel !== "avanzada" || (d.github && d.github.length > 0), {
    error: "Con nivel avanzada el GitHub es obligatorio",
    path: ["github"],
  });
