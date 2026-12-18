import { z } from "zod";

// esquema de registro: tambien lo reutiliza el ejercicio 6
export const registerSchema = z
  .object({
    nombre: z.string().min(2, "El nombre es demasiado corto"),
    email: z.email("Email no valido"),
    edad: z.coerce
      .number({ error: "La edad debe ser un numero" })
      .int("La edad debe ser un entero")
      .min(18, "Debes ser mayor de edad"),
    password: z.string().min(8, "Minimo 8 caracteres"),
    repetir: z.string(),
    aceptaTerminos: z.literal(true, { error: "Debes aceptar los terminos" }),
  })
  // validacion cruzada: el error se cuelga del campo "repetir"
  .refine((d) => d.password === d.repetir, {
    error: "Las contrasenas no coinciden",
    path: ["repetir"],
  });
