import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { obtenerTareas } from "../services/tareas.js";
import { STATES } from "../schemas/tarea.js";
import TarjetaTarea from "./TarjetaTarea.jsx";

export default function ListaTareas() {
  const [filtro, setFiltro] = useState("todas");

  const { data, isPending, isError, error, isFetching } = useQuery({
    queryKey: ["tareas"],
    queryFn: obtenerTareas,
    // la lista solo la cambiamos nosotros y cada mutacion invalida: 30 s sin refetch al reenfocar es razonable
    staleTime: 30_000,
  });

  if (isPending) return <p>Cargando tareas…</p>;
  if (isError) {
    // un ZodError (respuesta rara del servidor) se distingue de un fallo de red
    const mensaje = error.issues
      ? "El servidor devolvio datos con una forma inesperada."
      : error.message;
    return <p role="alert" className="error">{mensaje}</p>;
  }

  // contadores y filtro derivados de data: no se guardan en estado
  const pendientes = data.filter((t) => t.estado !== "hecha").length;
  const visibles = filtro === "todas" ? data : data.filter((t) => t.estado === filtro);

  return (
    <>
      <p role="status">
        {data.length} tareas · {pendientes} sin completar {isFetching && "· actualizando…"}
      </p>
      <label htmlFor="filtro-estado">Filtrar por estado</label>{" "}
      <select id="filtro-estado" value={filtro} onChange={(e) => setFiltro(e.target.value)}>
        <option value="todas">todas</option>
        {STATES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      {visibles.length === 0 && <p>No hay tareas con este filtro.</p>}
      {visibles.map((t) => (
        <TarjetaTarea key={t.id} tarea={t} />
      ))}
    </>
  );
}
