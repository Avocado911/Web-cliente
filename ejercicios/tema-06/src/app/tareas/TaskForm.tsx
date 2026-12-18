"use client";

import { useActionState } from "react";
import SubmitButton from "@/components/SubmitButton";
import { createTask, type FormState } from "./actions";

const initial: FormState = { ok: false, message: "", title: "" };

export default function TaskForm() {
  const [state, formAction] = useActionState(createTask, initial);
  return (
    <form action={formAction} className="space-y-2">
      <div className="flex gap-2">
        {/* key para que el input se repinte con el valor que devuelve la accion */}
        <input
          key={state.title + state.message}
          name="title"
          defaultValue={state.title}
          placeholder="Nueva tarea"
          className="flex-1 rounded border px-3 py-2"
        />
        <SubmitButton label="Añadir" pendingLabel="Añadiendo…" />
      </div>
      {state.message && (
        <p role="status" className={state.ok ? "text-green-700" : "text-red-600"}>
          {state.message}
        </p>
      )}
    </form>
  );
}
