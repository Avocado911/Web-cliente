import { useEffect, useState } from "react";

function Reloj() {
  const [ahora, setAhora] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setAhora(new Date()), 1000);
    console.log("Reloj: intervalo creado", id);
    // sin esta limpieza el intervalo seguiria vivo tras desmontar
    return () => {
      clearInterval(id);
      console.log("Reloj: intervalo limpiado", id);
    };
  }, []); // vacio: se crea una vez al montar

  return <p className="reloj">{ahora.toLocaleTimeString("es-ES")}</p>;
}

export default function Ejercicio06() {
  const [visible, setVisible] = useState(true);

  return (
    <section>
      <h2>Reloj con useEffect</h2>
      <button onClick={() => setVisible((v) => !v)}>{visible ? "Desmontar" : "Montar"} reloj</button>
      {visible && <Reloj />}
    </section>
  );
}
