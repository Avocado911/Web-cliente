import { useState } from "react";

export default function Ejercicio05() {
  const [tareas, setTareas] = useState([]);
  const [texto, setTexto] = useState("");
  const [busqueda, setBusqueda] = useState("");

  // la lista filtrada se calcula en cada render: guardarla en estado
  // obligaria a mantenerla sincronizada con tareas y busqueda
  const visibles = tareas.filter((t) => t.texto.toLowerCase().includes(busqueda.toLowerCase()));

  function anadir(e) {
    e.preventDefault();
    if (!texto.trim()) return;
    setTareas([...tareas, { id: crypto.randomUUID(), texto: texto.trim(), hecha: false }]);
    setTexto("");
  }

  function alternar(id) {
    setTareas(tareas.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)));
  }

  function borrar(id) {
    setTareas(tareas.filter((t) => t.id !== id));
  }

  return (
    <section>
      <h2>Filtro derivado</h2>
      <form onSubmit={anadir}>
        <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Nueva tarea" />
        <button type="submit">Anadir</button>
      </form>
      <input value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Buscar..." />
      <ul>
        {visibles.map((t) => (
          <li key={t.id} className={t.hecha ? "hecha" : ""}>
            {t.texto}
            <button onClick={() => alternar(t.id)}>{t.hecha ? "Deshacer" : "Hecha"}</button>
            <button onClick={() => borrar(t.id)}>Borrar</button>
          </li>
        ))}
      </ul>
      {visibles.length === 0 && <p>No hay tareas que mostrar.</p>}
    </section>
  );
}
