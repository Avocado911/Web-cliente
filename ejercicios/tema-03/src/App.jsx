import { useState } from "react";
import "./App.css";
import Ejercicio01 from "./ejercicio-01/Ejercicio01.jsx";
import Ejercicio02 from "./ejercicio-02/Ejercicio02.jsx";
import Ejercicio03 from "./ejercicio-03/Ejercicio03.jsx";
import Ejercicio04 from "./ejercicio-04/Ejercicio04.jsx";
import Ejercicio05 from "./ejercicio-05/Ejercicio05.jsx";
import Ejercicio06 from "./ejercicio-06/Ejercicio06.jsx";
import Ejercicio07 from "./ejercicio-07/Ejercicio07.jsx";
import Ejercicio08 from "./ejercicio-08/Ejercicio08.jsx";
import Ejercicio09 from "./ejercicio-09/Ejercicio09.jsx";
import Ejercicio10 from "./ejercicio-10/Ejercicio10.jsx";

// Cada ejercicio se importa aqui y se pone en Componente cuando este hecho
const EJERCICIOS = [
  { id: "ej-01", titulo: "1 · Hola componente", Componente: Ejercicio01 },
  { id: "ej-02", titulo: "2 · Tarjeta de perfil", Componente: Ejercicio02 },
  { id: "ej-03", titulo: "3 · Contador +3", Componente: Ejercicio03 },
  { id: "ej-04", titulo: "4 · Lista de tareas", Componente: Ejercicio04 },
  { id: "ej-05", titulo: "5 · Filtro derivado", Componente: Ejercicio05 },
  { id: "ej-06", titulo: "6 · Reloj con useEffect", Componente: Ejercicio06 },
  { id: "ej-07", titulo: "7 · Levantar el estado", Componente: Ejercicio07 },
  { id: "ej-08", titulo: "8 · Tema con useContext", Componente: Ejercicio08 },
  { id: "ej-09", titulo: "9 · Reducer de carrito", Componente: Ejercicio09 },
  { id: "ej-10", titulo: "10 · Refactor anti-efecto", Componente: Ejercicio10 },
];

export default function App() {
  const [activo, setActivo] = useState(EJERCICIOS[0].id);
  // el ejercicio que se ve se deriva del id: no se guarda el objeto entero en estado
  const ejercicio = EJERCICIOS.find((e) => e.id === activo);
  const { Componente } = ejercicio;

  return (
    <div className="app">
      <nav>
        <h1>Ejercicios · Tema 3</h1>
        {EJERCICIOS.map((e) => (
          <button key={e.id} className={e.id === activo ? "activo" : ""} onClick={() => setActivo(e.id)}>
            {e.titulo}
          </button>
        ))}
      </nav>
      <main>{Componente ? <Componente /> : <p>{ejercicio.titulo}: sin hacer todavia.</p>}</main>
    </div>
  );
}
