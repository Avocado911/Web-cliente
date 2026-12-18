import { useState } from "react";

// el hijo no tiene estado propio: recibe el valor y avisa al padre con onCambio
function Entrada({ valor, onCambio }) {
  return <input value={valor} onChange={(e) => onCambio(e.target.value)} placeholder="Escribe algo" />;
}

function Mayusculas({ texto }) {
  return <p>{texto.toUpperCase()}</p>;
}

export default function Ejercicio07() {
  // el estado vive en el padre comun para que los dos hermanos lo vean
  const [texto, setTexto] = useState("");

  return (
    <section>
      <h2>Levantar el estado</h2>
      <Entrada valor={texto} onCambio={setTexto} />
      <Mayusculas texto={texto} />
    </section>
  );
}
