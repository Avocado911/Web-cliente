import { useEffect, useState } from "react";
import { obtenerPosts } from "./servicios.js";

export default function Ejercicio07() {
  // tres estados a mano para una sola peticion
  const [posts, setPosts] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    obtenerPosts({ signal: controller.signal })
      .then(setPosts)
      .catch((e) => {
        // cancelar al desmontar no es un fallo real
        if (e.name !== "AbortError") setError(e);
      })
      .finally(() => setCargando(false));
    // limpieza: si el componente se desmonta se cancela la peticion
    return () => controller.abort();
  }, []);

  if (cargando) return <p>Cargando posts…</p>;
  if (error) return <p role="alert">No se pudieron cargar los posts: {error.message}</p>;

  return (
    <section>
      <h2>Posts (fetch a mano)</h2>
      <ul>
        {posts.map((p) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </section>
  );
}
