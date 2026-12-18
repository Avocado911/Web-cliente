// Laboratorio de Zod sin React. Se ejecuta con: npm run lab (o node laboratorio.js)
import { z } from "zod";

const playerSchema = z.object({
  alias: z.string().min(3, "El alias necesita al menos 3 caracteres"),
  email: z.email("Ese email no cuela"),
  nivel: z.coerce.number().int().min(1).max(99),
});

// 1) objeto correcto con .parse(): devuelve los datos validados
const correcto = { alias: "ada", email: "ada@u-tad.com", nivel: 7 };
console.log("1) parse correcto:", playerSchema.parse(correcto));

// 2) nivel como string: z.coerce lo convierte a numero antes de validar
const conString = playerSchema.parse({ ...correcto, nivel: "42" });
console.log("2) nivel '42' ->", conString.nivel, typeof conString.nivel);

// 3) objeto invalido con .parse(): lanza un ZodError
const invalido = { alias: "a", email: "no-es-un-email", nivel: 150 };
try {
  playerSchema.parse(invalido);
} catch (e) {
  console.log("3) parse lanza:", e.name, "con", e.issues.length, "problemas");
}

// 4) el mismo objeto con .safeParse(): no lanza, devuelve { success, data | error }
const resultado = playerSchema.safeParse(invalido);
if (!resultado.success) {
  console.log("4) safeParse -> campos que fallan:");
  for (const issue of resultado.error.issues) {
    console.log(`   - ${issue.path.join(".")}: ${issue.message}`);
  }
}
