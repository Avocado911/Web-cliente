export default function Marcador({ movimientos, segundos, victoria, onReiniciar }) {
  return (
    <div>
      <p>
        Movimientos: {movimientos} · Tiempo: {segundos} s
      </p>
      {victoria && <p>¡Ganaste en {movimientos} movimientos!</p>}
      <button onClick={onReiniciar}>Reiniciar</button>
    </div>
  );
}
