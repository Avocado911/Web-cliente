import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { borrarTarea, obtenerTareas } from "../servicios/tareas.js";

export default function ListaTareas() {
  const queryClient = useQueryClient();
  const { data, isPending, isError, error } = useQuery({ queryKey: ["tareas"], queryFn: obtenerTareas });

  const borrar = useMutation({
    mutationFn: borrarTarea,
    // tras borrar, la lista se vuelve a pedir
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tareas"] }),
  });

  if (isPending) return <p>Cargando tareas…</p>;
  if (isError) return <p role="alert" className="error">No se pudieron cargar las tareas: {error.message}</p>;
  if (data.length === 0) return <p>No hay tareas todavia.</p>;

  return (
    <>
      {borrar.isError && <p role="alert" className="error">No se pudo borrar: {borrar.error.message}</p>}
      <ul>
        {data.map((t) => (
          <li key={t.id}>
            {t.completed ? "✅" : "⬜"} {t.title}{" "}
            <button onClick={() => borrar.mutate(t.id)} disabled={borrar.isPending && borrar.variables === t.id} aria-label={`Borrar ${t.title}`}>
              {borrar.isPending && borrar.variables === t.id ? "Borrando…" : "🗑️"}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
