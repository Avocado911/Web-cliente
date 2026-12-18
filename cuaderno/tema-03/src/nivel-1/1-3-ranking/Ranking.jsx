const RANKING = [
  { id: "a1", jugador: "NOVA", puntos: 9800 },
  { id: "b2", jugador: "PIXEL", puntos: 8650 },
  { id: "c3", jugador: "KIRA", puntos: 7400 },
  { id: "d4", jugador: "BYTE", puntos: 5200 },
];

function Ranking({ jugadores }) {
  return (
    <ol>
      {/* el id del dato es una key estable: no depende de la posicion */}
      {jugadores.map((j) => (
        <li key={j.id}>
          {j.jugador} — {j.puntos}
          {j.puntos > 8000 && " 🏅"}
        </li>
      ))}
    </ol>
  );
}

export default function RankingArcade() {
  return (
    <section>
      <h2>Ranking de la sala arcade</h2>
      <Ranking jugadores={RANKING} />
    </section>
  );
}
