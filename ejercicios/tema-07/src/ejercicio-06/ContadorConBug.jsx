import { useState } from 'react'

// version con el bug de la instantanea: dentro de un mismo render "cuenta" vale siempre
// lo mismo, asi que las tres llamadas escriben el mismo valor y solo se suma 1
export default function ContadorConBug() {
  const [cuenta, setCuenta] = useState(0)

  function sumarTres() {
    setCuenta(cuenta + 1)
    setCuenta(cuenta + 1)
    setCuenta(cuenta + 1)
  }

  return (
    <section>
      <p>Cuenta: {cuenta}</p>
      <button onClick={() => setCuenta((c) => c + 1)}>+1</button>
      <button onClick={sumarTres}>+3</button>
    </section>
  )
}
