import { z } from "zod";

export const postSchema = z.object({
  id: z.number(),
  title: z.string(),
  body: z.string(),
  userId: z.number(),
});

// version rota a proposito: id como string, pero la API devuelve numeros
export const brokenPostSchema = postSchema.extend({ id: z.string() });
