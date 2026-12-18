import { useState } from "react";

// input controlado: el valor vive en el estado y el input lo muestra
export default function Ejercicio01() {
  const [texto, setTexto] = useState("");

  return (
    <section>
      <h2>Input controlado</h2>
      <label htmlFor="texto-libre">Escribe algo</label>
      <input id="texto-libre" value={texto} onChange={(e) => setTexto(e.target.value)} />
      {/* ambos valores se derivan de "texto" durante el render: no hace falta otro estado */}
      <p>Caracteres: {texto.length}</p>
      <p>En mayusculas: {texto.toUpperCase()}</p>
    </section>
  );
}
