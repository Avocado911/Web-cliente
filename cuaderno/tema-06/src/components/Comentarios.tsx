"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { comentar } from "@/app/gaceta/[id]/acciones";
import type { EstadoComentario } from "@/lib/gaceta";

const inicial: EstadoComentario = { ok: false, mensaje: "" };

function Boton() {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} className="rounded bg-stone-900 px-4 py-2 text-white disabled:opacity-50">
      {pending ? "Enviando…" : "Comentar"}
    </button>
  );
}

// unica hoja cliente de la gaceta: useActionState y useFormStatus necesitan el navegador.
// Los comentarios ya publicados se pintan en el servidor (page.tsx), no aqui
export default function Comentarios({ id }: { id: string }) {
  const [estado, accion] = useActionState(comentar, inicial);
  return (
    <form key={estado.mensaje + (estado.texto ?? "")} action={accion} className="space-y-2">
      <input type="hidden" name="id" value={id} />
      <input name="autor" defaultValue={estado.autor ?? ""} placeholder="Tu nombre" className="w-full rounded border px-3 py-2" />
      <textarea name="texto" defaultValue={estado.texto ?? ""} rows={3} placeholder="Tu comentario" className="w-full rounded border px-3 py-2" />
      <Boton />
      {estado.mensaje && (
        <p role="status" className={estado.ok ? "text-green-700" : "text-red-600"}>{estado.mensaje}</p>
      )}
    </form>
  );
}
