import { useState } from "react";

export default function Ejercicio03() {
  const [cuenta, setCuenta] = useState(0);

  function sumarTres() {
    // cada llamada recibe el valor mas reciente, asi que suma 3 de verdad
    setCuenta((c) => c + 1);
    setCuenta((c) => c + 1);
    setCuenta((c) => c + 1);
  }

  // Con setCuenta(cuenta + 1) tres veces no funcionaria: dentro de este
  // render "cuenta" es una foto fija (por ejemplo 0), asi que las tres
  // llamadas piden poner 1 y al final solo se suma 1. La funcion
  // actualizadora encadena el resultado de la anterior.

  return (
    <section>
      <h2>Contador</h2>
      <p>Cuenta: {cuenta}</p>
      <button onClick={() => setCuenta((c) => c + 1)}>+1</button>
      <button onClick={sumarTres}>+3</button>
      <button onClick={() => setCuenta(0)}>Reiniciar</button>
    </section>
  );
}
