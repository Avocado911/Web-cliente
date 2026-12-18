import { useState } from "react";

export default function Ejercicio04() {
  const [tareas, setTareas] = useState([]);
  const [texto, setTexto] = useState("");

  function anadir(e) {
    e.preventDefault();
    if (!texto.trim()) return;
    // spread: array nuevo, nunca push. El id estable evita usar el indice como key
    setTareas([...tareas, { id: crypto.randomUUID(), texto: texto.trim(), hecha: false }]);
    setTexto("");
  }

  function alternar(id) {
    // map devuelve un array nuevo y copia solo la tarea cambiada
    setTareas(tareas.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)));
  }

  function borrar(id) {
    setTareas(tareas.filter((t) => t.id !== id));
  }

  return (
    <section>
      <h2>Lista de tareas</h2>
      <form onSubmit={anadir}>
        <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Nueva tarea" />
        <button type="submit">Anadir</button>
      </form>
      <ul>
        {tareas.map((t) => (
          <li key={t.id} className={t.hecha ? "hecha" : ""}>
            {t.texto}
            <button onClick={() => alternar(t.id)}>{t.hecha ? "Deshacer" : "Hecha"}</button>
            <button onClick={() => borrar(t.id)}>Borrar</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
