import { useState } from "react";

export default function Aplausometro() {
  // un solo estado: el mensaje se deriva del contador
  const [aplausos, setAplausos] = useState(0);

  let mensaje;
  if (aplausos < 5) mensaje = "Timido...";
  else if (aplausos < 15) mensaje = "¡Se anima la sala!";
  else mensaje = "¡OVACION TOTAL! 🎉";

  return (
    <section>
      <h2>El aplausometro</h2>
      <p>Aplausos: {aplausos}</p>
      <p>{mensaje}</p>
      <button onClick={() => setAplausos((a) => a + 1)}>👏 Aplaudir</button>
      <button onClick={() => setAplausos(0)}>Reiniciar</button>
    </section>
  );
}
