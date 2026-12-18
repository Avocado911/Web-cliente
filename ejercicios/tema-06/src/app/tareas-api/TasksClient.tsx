"use client";

import { useEffect, useState } from "react";

type Task = { id: number; title: string };

// ejercicio 9: Client Component que consume el Route Handler con fetch (como en la U4)
export default function TasksClient() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  async function load() {
    const res = await fetch("/api/tareas");
    setTasks(await res.json());
  }

  useEffect(() => {
    // la carga inicial va dentro de una promesa: el estado se actualiza al resolver
    fetch("/api/tareas")
      .then((res) => res.json())
      .then(setTasks);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/tareas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) {
      const data = await res.json();
      setMessage(`Error ${res.status}: ${data.error}`);
      return;
    }
    setMessage("Creada");
    setTitle("");
    await load();
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Título"
          className="flex-1 rounded border px-3 py-2"
        />
        <button className="rounded bg-indigo-600 px-4 py-2 text-white">Enviar POST</button>
      </form>
      {message && <p className="mt-2 text-sm text-slate-600">{message}</p>}
      <button onClick={load} className="mt-4 text-sm text-indigo-600 underline">
        Recargar con GET
      </button>
      <ul className="mt-2 space-y-1">
        {tasks.map((t) => (
          <li key={t.id} className="rounded border bg-white px-3 py-2">
            {t.id}. {t.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
