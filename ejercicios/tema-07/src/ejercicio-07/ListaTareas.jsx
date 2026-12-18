import { useState } from 'react'

// lista de tareas de la unidad 3: el estado nunca se muta (spread, map y filter)
export default function ListaTareas() {
  const [tareas, setTareas] = useState([])
  const [texto, setTexto] = useState('')
  const [siguienteId, setSiguienteId] = useState(1)

  function anadir(e) {
    e.preventDefault()
    if (texto.trim() === '') return
    setTareas([...tareas, { id: siguienteId, texto: texto.trim(), hecha: false }])
    setSiguienteId(siguienteId + 1)
    setTexto('')
  }

  function alternar(id) {
    setTareas(tareas.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)))
  }

  function borrar(id) {
    setTareas(tareas.filter((t) => t.id !== id))
  }

  return (
    <section>
      <form onSubmit={anadir}>
        <label>
          Nueva tarea
          <input value={texto} onChange={(e) => setTexto(e.target.value)} />
        </label>
        <button type="submit">Anadir</button>
      </form>
      <ul>
        {tareas.map((t) => (
          <li key={t.id}>
            <label>
              <input type="checkbox" checked={t.hecha} onChange={() => alternar(t.id)} />
              <span style={{ textDecoration: t.hecha ? 'line-through' : 'none' }}>{t.texto}</span>
            </label>
            <button onClick={() => borrar(t.id)}>Borrar {t.texto}</button>
          </li>
        ))}
      </ul>
    </section>
  )
}
