import { useState } from 'react'

// contador de la unidad 3: "+1" y "+3"
export default function Contador() {
  const [cuenta, setCuenta] = useState(0)

  // con la funcion actualizadora cada llamada parte del valor ya actualizado,
  // asi que tres llamadas suman tres de verdad
  function sumarTres() {
    setCuenta((c) => c + 1)
    setCuenta((c) => c + 1)
    setCuenta((c) => c + 1)
  }

  return (
    <section>
      <p>Cuenta: {cuenta}</p>
      <button onClick={() => setCuenta((c) => c + 1)}>+1</button>
      <button onClick={sumarTres}>+3</button>
    </section>
  )
}
