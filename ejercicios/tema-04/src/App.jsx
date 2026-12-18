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
import Ejercicio11 from "./ejercicio-11/Ejercicio11.jsx";
import Ejercicio12 from "./ejercicio-12/Ejercicio12.jsx";

// Cada ejercicio se importa aqui y se pone en Componente cuando este hecho
const EJERCICIOS = [
  { id: "ej-01", titulo: "1 · Input controlado", Componente: Ejercicio01 },
  { id: "ej-02", titulo: "2 · Login con RHF", Componente: Ejercicio02 },
  { id: "ej-03", titulo: "3 · Registro con Zod", Componente: Ejercicio03 },
  { id: "ej-04", titulo: "4 · Alta de producto", Componente: Ejercicio04 },
  { id: "ej-05", titulo: "5 · Controller + react-select", Componente: Ejercicio05 },
  { id: "ej-06", titulo: "6 · Registro accesible", Componente: Ejercicio06 },
  { id: "ej-07", titulo: "7 · fetch a mano", Componente: Ejercicio07 },
  { id: "ej-08", titulo: "8 · TanStack Query", Componente: Ejercicio08 },
  { id: "ej-09", titulo: "9 · Respuesta con Zod", Componente: Ejercicio09 },
  { id: "ej-10", titulo: "10 · useMutation", Componente: Ejercicio10 },
  { id: "ej-11", titulo: "11 · XSS y token", Componente: Ejercicio11 },
  { id: "ej-12", titulo: "12 · Mini-app CRUD", Componente: Ejercicio12 },
];

export default function App() {
  const [activo, setActivo] = useState(EJERCICIOS[0].id);
  // el ejercicio que se ve se deriva del id: no se guarda el objeto entero en estado
  const ejercicio = EJERCICIOS.find((e) => e.id === activo);
  const { Componente } = ejercicio;

  return (
    <div className="app">
      <nav>
        <h1>Ejercicios · Tema 4</h1>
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
