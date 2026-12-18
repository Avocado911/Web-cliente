export default function Resultado({ puntos, total, onReiniciar }) {
  // el porcentaje y el mensaje se derivan de puntos, no se guardan
  const porcentaje = Math.round((puntos / total) * 100);
  let mensaje = "Hay que repasar la unidad.";
  if (porcentaje >= 90) mensaje = "¡Sobresaliente!";
  else if (porcentaje >= 60) mensaje = "Bien, vas por buen camino.";

  return (
    <div>
      <h3>
        {puntos} de {total} aciertos ({porcentaje}%)
      </h3>
      <p>{mensaje}</p>
      <button onClick={onReiniciar}>Jugar otra vez</button>
    </div>
  );
}
