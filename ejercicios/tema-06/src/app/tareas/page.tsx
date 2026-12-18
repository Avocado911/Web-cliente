import { listTasks } from "@/lib/tasks";
import TaskForm from "./TaskForm";

// la lista vive en memoria y cambia: nada de prerender estatico
export const dynamic = "force-dynamic";

// ejercicio 8: Server Component que lista y un formulario cliente con Server Action
export default function TasksPage() {
  const tasks = listTasks();
  return (
    <section>
      <h1 className="text-3xl font-bold">Tareas</h1>
      <div className="mt-4">
        <TaskForm />
      </div>
      <ul className="mt-6 space-y-1">
        {tasks.map((t) => (
          <li key={t.id} className="rounded border bg-white px-3 py-2">
            {t.title}
          </li>
        ))}
      </ul>
    </section>
  );
}
