import { useEffect, useState } from 'react'

// componente de los apuntes / U4: tres estados (cargando, error, datos)
export default function ListaMisiones() {
  const [misiones, setMisiones] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/misiones')
      .then((res) => {
        // fetch no falla con un 500: hay que mirar res.ok a mano
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then(setMisiones)
      .catch((e) => setError(e.message))
  }, [])

  if (error) return <p role="alert">Error: {error}</p>
  if (!misiones) return <p>Cargando…</p>
  return (
    <ul>
      {misiones.map((m) => (
        <li key={m.id}>{m.titulo}</li>
      ))}
    </ul>
  )
}
