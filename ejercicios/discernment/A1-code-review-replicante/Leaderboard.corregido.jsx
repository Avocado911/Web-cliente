import { useState } from "react";

// los datos van fuera: no se recrean en cada render y cada jugador tiene id
const JUGADORES = [
  { id: "a1", nombre: "KIRA", puntos: 7400 },
  { id: "b2", nombre: "NOVA", puntos: 9800 },
  { id: "c3", nombre: "BYTE", puntos: 5200 },
  { id: "d4", nombre: "PIXEL", puntos: 8650 },
];

function Leaderboard({ jugadores }) {
  // el estado es solo lo que cambia aqui: ids borrados y si se ordena
  const [borrados, setBorrados] = useState([]);
  const [ordenado, setOrdenado] = useState(false);

  // lista y total se derivan; [...] hace copia para no mutar la prop
  const restantes = jugadores.filter((j) => !borrados.includes(j.id));
  const lista = ordenado ? [...restantes].sort((a, b) => b.puntos - a.puntos) : restantes;

  return (
    <section>
      <h2>Ranking ({lista.length} jugadores)</h2>
      <button onClick={() => setOrdenado(true)}>Ordenar por puntos</button>
      <ol>
        {lista.map((j) => (
          <li key={j.id}>
            {j.nombre} — {j.puntos} pts
            <button onClick={() => setBorrados([...borrados, j.id])}>✕</button>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function App() {
  return <Leaderboard jugadores={JUGADORES} />;
}
