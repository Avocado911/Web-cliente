import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { obtenerPosts } from "../ejercicio-07/servicios.js";

// contador de llamadas reales a la red: asi se ve el dedupe sin abrir DevTools
// (en desarrollo, StrictMode no duplica las queryFn de TanStack Query)
let peticiones = 0;
async function obtenerPostsContando() {
  peticiones += 1;
  return obtenerPosts();
}

// mismo QueryClientProvider que viene de main.jsx
function ListaPosts({ titulo }) {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["posts-ej8"],
    queryFn: obtenerPostsContando,
  });

  if (isPending) return <p>Cargando posts…</p>;
  if (isError) return <p role="alert">Error: {error.message}</p>;

  return (
    <div>
      <h3>{titulo}</h3>
      <ul>
        {data.map((p) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </div>
  );
}

// segundo componente con la MISMA queryKey: comparte cache y no lanza otra peticion
function ContadorPosts() {
  const { data } = useQuery({ queryKey: ["posts-ej8"], queryFn: obtenerPostsContando });
  return <p>Segundo componente, misma queryKey: {data ? `${data.length} posts` : "esperando…"}</p>;
}

export default function Ejercicio08() {
  const [verSegundo, setVerSegundo] = useState(true);

  return (
    <section>
      <h2>Posts con TanStack Query</h2>
      <p>Peticiones reales a la red desde que se cargo la pagina: {peticiones} (mira tambien Network).</p>
      <button onClick={() => setVerSegundo((v) => !v)}>{verSegundo ? "Quitar" : "Poner"} segundo componente</button>
      <ListaPosts titulo="Primer componente" />
      {verSegundo && <ContadorPosts />}
    </section>
  );
}
