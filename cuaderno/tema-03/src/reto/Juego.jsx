import { useEffect, useReducer } from "react";
import { crearEstadoInicial, reducer } from "./logica.js";
import Tablero from "./Tablero.jsx";
import Marcador from "./Marcador.jsx";
import "./reto.css";

export default function Juego() {
  const [estado, dispatch] = useReducer(reducer, null, crearEstadoInicial);
  const { cartas, destapadas, movimientos, segundos } = estado;

  // victoria derivada: no se guarda
  const victoria = cartas.every((c) => c.resuelta);

  // con dos cartas destapadas se espera 800 ms para que se vean y se resuelve
  useEffect(() => {
    if (destapadas.length !== 2) return;
    const id = setTimeout(() => dispatch({ tipo: "resolverTurno" }), 800);
    // si cambia el estado antes (o se desmonta) se cancela el timeout
    return () => clearTimeout(id);
  }, [destapadas]);

  // cronometro: se para al ganar porque el efecto se limpia y no se vuelve a crear
  useEffect(() => {
    if (victoria) return;
    const id = setInterval(() => dispatch({ tipo: "tic" }), 1000);
    return () => clearInterval(id);
  }, [victoria]);

  return (
    <section>
      <h2>Memoria Cosmica</h2>
      <Marcador movimientos={movimientos} segundos={segundos} victoria={victoria} onReiniciar={() => dispatch({ tipo: "reiniciar" })} />
      <Tablero cartas={cartas} destapadas={destapadas} onDestapar={(id) => dispatch({ tipo: "destapar", id })} />
    </section>
  );
}
