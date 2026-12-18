import { useMutation, useQueryClient } from "@tanstack/react-query";
import { actualizarEstado, borrarTarea } from "../services/tareas.js";

export default function TarjetaTarea({ tarea }) {
  const queryClient = useQueryClient();
  const invalidar = () => queryClient.invalidateQueries({ queryKey: ["tareas"] });

  // una mutacion por accion, cada una con su invalidacion y su feedback
  const borrar = useMutation({ mutationFn: borrarTarea, onSuccess: invalidar });
  const completar = useMutation({
    mutationFn: () => actualizarEstado(tarea.id, "hecha"),
    onSuccess: invalidar,
  });

  const ocupada = borrar.isPending || completar.isPending;

  return (
    <article className="tarjeta">
      <h3>{tarea.titulo}</h3>
      <p>
        Responsable: {tarea.responsable} · {tarea.horas} h · Estado: <strong>{tarea.estado}</strong>
      </p>
      <div className="fila">
        <button onClick={() => completar.mutate()} disabled={ocupada || tarea.estado === "hecha"}>
          {completar.isPending ? "Completando…" : "Completar"}
        </button>
        <button onClick={() => borrar.mutate(tarea.id)} disabled={ocupada} aria-label={`Borrar ${tarea.titulo}`}>
          {borrar.isPending ? "Borrando…" : "Borrar"}
        </button>
      </div>
      {completar.isError && <p role="alert" className="error">No se pudo completar: {completar.error.message}</p>}
      {borrar.isError && <p role="alert" className="error">No se pudo borrar: {borrar.error.message}</p>}
    </article>
  );
}
