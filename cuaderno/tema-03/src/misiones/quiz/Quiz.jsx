import { useState } from "react";
import { PREGUNTAS } from "./preguntas.js";
import Resultado from "./Resultado.jsx";
import "./quiz.css";

export default function Quiz() {
  const [indice, setIndice] = useState(0);
  const [puntos, setPuntos] = useState(0);
  // indice de la opcion pulsada (o null si aun no se ha respondido)
  const [seleccion, setSeleccion] = useState(null);

  function reiniciar() {
    setIndice(0);
    setPuntos(0);
    setSeleccion(null);
  }

  if (indice >= PREGUNTAS.length) {
    return <Resultado puntos={puntos} total={PREGUNTAS.length} onReiniciar={reiniciar} />;
  }

  const pregunta = PREGUNTAS[indice];

  function responder(i) {
    if (seleccion !== null) return; // ya respondida: no se puntua dos veces
    setSeleccion(i);
    if (i === pregunta.correcta) setPuntos((p) => p + 1);
  }

  function siguiente() {
    setSeleccion(null);
    setIndice((i) => i + 1);
  }

  // la clase de cada boton se calcula en el render a partir de seleccion
  function claseOpcion(i) {
    if (seleccion === null) return "";
    if (i === pregunta.correcta) return "correcta";
    if (i === seleccion) return "incorrecta";
    return "";
  }

  return (
    <section>
      <h2>Trivial de la Academia</h2>
      <p>
        Pregunta {indice + 1} de {PREGUNTAS.length}
      </p>
      <progress value={indice} max={PREGUNTAS.length} />
      <h3>{pregunta.texto}</h3>
      <ul className="opciones">
        {pregunta.opciones.map((op, i) => (
          <li key={op}>
            <button className={claseOpcion(i)} onClick={() => responder(i)}>
              {op}
            </button>
          </li>
        ))}
      </ul>
      {seleccion !== null && <button onClick={siguiente}>Siguiente</button>}
    </section>
  );
}
