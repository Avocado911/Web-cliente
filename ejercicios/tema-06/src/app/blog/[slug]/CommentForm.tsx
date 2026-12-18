"use client";

import { useActionState } from "react";
import SubmitButton from "@/components/SubmitButton";
import { sendComment, type CommentState } from "./actions";

const initial: CommentState = { ok: false, message: "", author: "", text: "" };

export default function CommentForm({ slug }: { slug: string }) {
  const [state, formAction] = useActionState(sendComment, initial);
  return (
    // la key reinicia los campos con lo que devuelve la accion (se vacian al publicar, se conservan en error)
    <form key={state.message + state.text} action={formAction} className="space-y-2">
      <input type="hidden" name="slug" value={slug} />
      <input name="author" defaultValue={state.author} placeholder="Tu nombre" className="w-full rounded border px-3 py-2" />
      <textarea name="text" defaultValue={state.text} placeholder="Tu comentario" rows={3} className="w-full rounded border px-3 py-2" />
      <SubmitButton label="Comentar" pendingLabel="Enviando…" />
      {state.message && (
        <p role="status" className={state.ok ? "text-green-700" : "text-red-600"}>
          {state.message}
        </p>
      )}
    </form>
  );
}
