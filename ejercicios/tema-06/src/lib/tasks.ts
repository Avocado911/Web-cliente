export type Task = { id: number; title: string };

// "base de datos" en memoria. Va en globalThis para que no se pierda cuando
// Next recarga modulos en desarrollo o los comparten varias rutas
const store = globalThis as typeof globalThis & { __tasks?: Task[] };
if (!store.__tasks) {
  store.__tasks = [{ id: 1, title: "Leer la unidad 6" }];
}

export function listTasks(): Task[] {
  return store.__tasks!;
}

export function addTask(title: string): Task {
  const list = store.__tasks!;
  const task = { id: list.length ? list[list.length - 1].id + 1 : 1, title };
  list.push(task);
  return task;
}
