export default function TarjetaHabito({ habito, onHecho, onEliminar }) {
  return (
    <li className={habito.hechoHoy ? "hecha" : ""}>
      {habito.nombre} · racha {habito.racha}
      <button onClick={() => onHecho(habito.id)}>{habito.hechoHoy ? "Deshacer" : "Hecho hoy"}</button>
      <button onClick={() => onEliminar(habito.id)}>Eliminar</button>
    </li>
  );
}
