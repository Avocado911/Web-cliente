import { useState } from "react";
import "./App.css";
import Contador from "./ejercicio-06/Contador.jsx";
import ListaTareas from "./ejercicio-07/ListaTareas.jsx";
import ListaMisiones from "./ejercicio-08/ListaMisiones.jsx";
import FormularioContacto from "./ejercicio-09/FormularioContacto.jsx";

// los ejercicios 1-5 y 10 son funciones puras: solo tienen tests, no pantalla
const EJERCICIOS = [
  { id: "ej-01", titulo: "1 · esBisiesto (solo tests)", Componente: null },
  { id: "ej-02", titulo: "2 · mediana (solo tests)", Componente: null },
  { id: "ej-03", titulo: "3 · agruparPorNivel (solo tests)", Componente: null },
  { id: "ej-04", titulo: "4 · reintentar (solo tests)", Componente: null },
  { id: "ej-05", titulo: "5 · debounce (solo tests)", Componente: null },
  { id: "ej-06", titulo: "6 · Contador +3", Componente: Contador },
  { id: "ej-07", titulo: "7 · Lista de tareas", Componente: ListaTareas },
  { id: "ej-08", titulo: "8 · ListaMisiones", Componente: ListaMisiones },
  { id: "ej-09", titulo: "9 · Formulario", Componente: () => <FormularioContacto onEnviar={(datos) => console.log(datos)} /> },
  { id: "ej-10", titulo: "10 · Regresion (solo tests)", Componente: null },
];

export default function App() {
  const [activo, setActivo] = useState(EJERCICIOS[0].id);
  // el ejercicio que se ve se deriva del id: no se guarda el objeto entero en estado
  const ejercicio = EJERCICIOS.find((e) => e.id === activo);
  const { Componente } = ejercicio;

  return (
    <div className="app">
      <nav>
        <h1>Ejercicios · Tema 7</h1>
        {EJERCICIOS.map((e) => (
          <button key={e.id} className={e.id === activo ? "activo" : ""} onClick={() => setActivo(e.id)}>
            {e.titulo}
          </button>
        ))}
      </nav>
      <main>{Componente ? <Componente /> : <p>{ejercicio.titulo}: se prueba con npm run test:run.</p>}</main>
    </div>
  );
}
