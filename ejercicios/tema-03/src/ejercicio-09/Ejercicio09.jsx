import { useReducer } from "react";

const CATALOGO = [
  { id: "p1", nombre: "Teclado", precio: 45 },
  { id: "p2", nombre: "Raton", precio: 20 },
  { id: "p3", nombre: "Monitor", precio: 180 },
];

// todas las transiciones en un sitio; el reducer nunca muta, devuelve estado nuevo
function carritoReducer(carrito, accion) {
  switch (accion.tipo) {
    case "anadir": {
      const existe = carrito.some((l) => l.id === accion.producto.id);
      if (existe) {
        return carrito.map((l) => (l.id === accion.producto.id ? { ...l, cantidad: l.cantidad + 1 } : l));
      }
      return [...carrito, { ...accion.producto, cantidad: 1 }];
    }
    case "quitar":
      return carrito.filter((l) => l.id !== accion.id);
    case "vaciar":
      return [];
    default:
      return carrito;
  }
}

export default function Ejercicio09() {
  const [carrito, dispatch] = useReducer(carritoReducer, []);
  // el total se deriva, no se guarda
  const total = carrito.reduce((suma, l) => suma + l.precio * l.cantidad, 0);

  return (
    <section>
      <h2>Carrito con useReducer</h2>
      <ul>
        {CATALOGO.map((p) => (
          <li key={p.id}>
            {p.nombre} · {p.precio} EUR
            <button onClick={() => dispatch({ tipo: "anadir", producto: p })}>Anadir</button>
          </li>
        ))}
      </ul>
      <h3>Carrito</h3>
      {carrito.length === 0 && <p>Esta vacio.</p>}
      <ul>
        {carrito.map((l) => (
          <li key={l.id}>
            {l.nombre} x{l.cantidad}
            <button onClick={() => dispatch({ tipo: "quitar", id: l.id })}>Quitar</button>
          </li>
        ))}
      </ul>
      <p>Total: {total} EUR</p>
      <button onClick={() => dispatch({ tipo: "vaciar" })}>Vaciar</button>
    </section>
  );
}
