import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { postSchema, brokenPostSchema } from "./esquema.js";

async function fetchValidatedPosts(schema) {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
  if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
  // .parse lanza ZodError si la forma no coincide, y useQuery lo recoge como isError
  return z.array(schema).parse(await response.json());
}

export default function Ejercicio09() {
  const [roto, setRoto] = useState(false);

  const { data, isPending, isError, error } = useQuery({
    // la clave lleva el flag: cada variante tiene su propia cache
    queryKey: ["posts-ej9", roto],
    queryFn: () => fetchValidatedPosts(roto ? brokenPostSchema : postSchema),
    // sin reintentos para ver el error al momento (por defecto serian 3 con espera)
    retry: false,
  });

  return (
    <section>
      <h2>Validar la respuesta con Zod</h2>
      <label>
        <input type="checkbox" checked={roto} onChange={(e) => setRoto(e.target.checked)} /> Romper el esquema (id como string)
      </label>
      {isPending && <p>Cargando…</p>}
      {isError && (
        <p role="alert" className="error">
          La respuesta no cumple el esquema ({error.issues ? `${error.issues.length} problemas` : error.message}).
        </p>
      )}
      {data && (
        <ul>
          {data.map((p) => (
            <li key={p.id}>{p.title}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
