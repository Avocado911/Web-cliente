import FormularioTarea from "./componentes/FormularioTarea.jsx";
import ListaTareas from "./componentes/ListaTareas.jsx";

// el QueryClientProvider esta en main.jsx; aqui solo se juntan las piezas
export default function Ejercicio12() {
  return (
    <section>
      <h2>Mini-app CRUD de tareas</h2>
      <FormularioTarea />
      <h3>Tareas</h3>
      <p className="ayuda">jsonplaceholder simula las escrituras y no persiste: se ve el DELETE/POST y el refetch en Network, pero la lista no cambia.</p>
      <ListaTareas />
    </section>
  );
}
