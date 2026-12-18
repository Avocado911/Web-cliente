import { useState } from "react";
import "./App.css";
import Newsletter from "./nivel-1/1-2-newsletter/Newsletter.jsx";
import CazadorDe404 from "./nivel-1/1-3-cazador-404/CazadorDe404.jsx";
import Autopsia from "./nivel-1/1-4-autopsia-devtools/Autopsia.jsx";
import Hackathon from "./misiones/hackathon/Hackathon.jsx";
import Tienda from "./misiones/tienda/Tienda.jsx";
import Agora from "./misiones/agora/Agora.jsx";
import MissionControl from "./reto/MissionControl.jsx";

// Cada ejercicio se importa aqui y se pone en Componente cuando este hecho
// (el 1.1 no tiene componente: es un script de node, mira su README)
const EJERCICIOS = [
  { id: "1-1", titulo: "1.1 Zod en el laboratorio (node)", Componente: null },
  { id: "1-2", titulo: "1.2 Newsletter con register", Componente: Newsletter },
  { id: "1-3", titulo: "1.3 Cazador de 404", Componente: CazadorDe404 },
  { id: "1-4", titulo: "1.4 Autopsia en DevTools", Componente: Autopsia },
  { id: "hackathon", titulo: "Mision 1 · HackU-tad 2026", Componente: Hackathon },
  { id: "tienda", titulo: "Mision 2 · TiendaLab", Componente: Tienda },
  { id: "agora", titulo: "Mision 3 · Agora", Componente: Agora },
  { id: "reto", titulo: "Reto jefe · Mission Control", Componente: MissionControl },
];

export default function App() {
  const [activo, setActivo] = useState(EJERCICIOS[1].id);
  // el ejercicio que se ve se deriva del id: no se guarda el objeto entero en estado
  const ejercicio = EJERCICIOS.find((e) => e.id === activo);
  const { Componente } = ejercicio;

  return (
    <div className="app">
      <nav>
        <h1>Cuaderno 4 · Formularios y HTTP</h1>
        {EJERCICIOS.map((e) => (
          <button key={e.id} className={e.id === activo ? "activo" : ""} onClick={() => setActivo(e.id)}>
            {e.titulo}
          </button>
        ))}
      </nav>
      <main>
        {Componente ? <Componente /> : <p>{ejercicio.titulo}: se ejecuta con <code>npm run lab</code>, no tiene pantalla.</p>}
      </main>
    </div>
  );
}
