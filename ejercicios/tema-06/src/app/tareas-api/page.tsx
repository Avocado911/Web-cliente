import TasksClient from "./TasksClient";

export default function TasksApiPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Tareas vía API</h1>
      <p className="mt-1 text-slate-600">Usa GET y POST de /api/tareas desde el navegador.</p>
      <div className="mt-4">
        <TasksClient />
      </div>
    </section>
  );
}
