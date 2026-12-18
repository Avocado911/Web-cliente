import FormularioTarea from "./components/FormularioTarea.jsx";
import ListaTareas from "./components/ListaTareas.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";

// el QueryClientProvider esta en main.jsx
export default function MissionControl() {
  return (
    <section>
      <h2>Mission Control</h2>
      <ErrorBoundary>
        <FormularioTarea />
        <h3>Tareas</h3>
        <ListaTareas />
      </ErrorBoundary>
    </section>
  );
}
