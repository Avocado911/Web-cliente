import { useState } from "react";

// Refactor: sin useEffect y sin useState para el total.
// Segun "You Might Not Need an Effect" (react.dev), si un valor se puede
// calcular a partir de props o estado, se calcula durante el render: un efecto
// que hace setState solo anade un render extra y un estado que puede quedar
// desincronizado. Aqui total siempre coincide con precios.
function Total({ precios }) {
  const total = precios.reduce((suma, p) => suma + p, 0);
  return <p>Total: {total} EUR</p>;
}

export default function Ejercicio10() {
  const [precios, setPrecios] = useState([10, 25, 5]);
  const [nuevo, setNuevo] = useState("");

  function anadir(e) {
    e.preventDefault();
    const valor = Number(nuevo);
    if (!nuevo || Number.isNaN(valor)) return;
    setPrecios([...precios, valor]);
    setNuevo("");
  }

  return (
    <section>
      <h2>Refactor anti-efecto</h2>
      <p>Precios: {precios.join(", ")}</p>
      <form onSubmit={anadir}>
        <input type="number" value={nuevo} onChange={(e) => setNuevo(e.target.value)} placeholder="Precio" />
        <button type="submit">Anadir precio</button>
      </form>
      <Total precios={precios} />
    </section>
  );
}
