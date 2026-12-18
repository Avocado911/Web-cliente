import { useState } from "react";
import FormularioHabito from "./FormularioHabito.jsx";
import ListaHabitos from "./ListaHabitos.jsx";
import PanelResumen from "./PanelResumen.jsx";

export default function AppHabitos() {
  // unico estado de la mision: el array de habitos vive aqui
  const [habitos, setHabitos] = useState([
    { id: "h1", nombre: "Leer 20 minutos", hechoHoy: false, racha: 3 },
    { id: "h2", nombre: "Entrenar", hechoHoy: false, racha: 0 },
  ]);

  function anadir(nombre) {
    setHabitos([...habitos, { id: crypto.randomUUID(), nombre, hechoHoy: false, racha: 0 }]);
  }

  function alternarHecho(id) {
    // al marcar suma racha y al desmarcar la devuelve: asi no se puede abusar del boton
    setHabitos(
      habitos.map((h) =>
        h.id === id ? { ...h, hechoHoy: !h.hechoHoy, racha: h.hechoHoy ? h.racha - 1 : h.racha + 1 } : h,
      ),
    );
  }

  function eliminar(id) {
    setHabitos(habitos.filter((h) => h.id !== id));
  }

  // reto: los no completados pierden la racha
  function nuevoDia() {
    setHabitos(habitos.map((h) => ({ ...h, racha: h.hechoHoy ? h.racha : 0, hechoHoy: false })));
  }

  return (
    <section>
      <h2>Forja de habitos</h2>
      <FormularioHabito onAnadir={anadir} />
      <PanelResumen habitos={habitos} />
      <ListaHabitos habitos={habitos} onHecho={alternarHecho} onEliminar={eliminar} />
      <button onClick={nuevoDia}>Nuevo dia</button>
    </section>
  );
}
