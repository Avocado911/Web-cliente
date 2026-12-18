import TarjetaHabito from "./TarjetaHabito.jsx";

export default function ListaHabitos({ habitos, onHecho, onEliminar }) {
  return (
    <ul>
      {habitos.map((h) => (
        <TarjetaHabito key={h.id} habito={h} onHecho={onHecho} onEliminar={onEliminar} />
      ))}
    </ul>
  );
}
