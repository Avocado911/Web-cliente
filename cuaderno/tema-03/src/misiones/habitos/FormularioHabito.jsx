import { useState } from "react";

export default function FormularioHabito({ onAnadir }) {
  // el input es controlado: su valor vive en este estado local
  const [nombre, setNombre] = useState("");

  function enviar(e) {
    e.preventDefault();
    if (!nombre.trim()) return; // rechaza habitos vacios
    onAnadir(nombre.trim());
    setNombre("");
  }

  return (
    <form onSubmit={enviar}>
      <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Nuevo habito" />
      <button type="submit">Anadir</button>
    </form>
  );
}
