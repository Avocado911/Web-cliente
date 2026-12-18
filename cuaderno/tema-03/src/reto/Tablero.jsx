import Carta from "./Carta.jsx";

export default function Tablero({ cartas, destapadas, onDestapar }) {
  return (
    <div className="tablero">
      {cartas.map((c) => (
        // boca arriba es un dato derivado: resuelta o destapada en este turno
        <Carta key={c.id} emoji={c.emoji} resuelta={c.resuelta} bocaArriba={c.resuelta || destapadas.includes(c.id)} onClick={() => onDestapar(c.id)} />
      ))}
    </div>
  );
}
