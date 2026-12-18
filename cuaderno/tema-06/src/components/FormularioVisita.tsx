"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { firmar } from "@/app/visitas/actions";
import type { Estado } from "@/lib/visitas";

const MAX = 200;
const inicial: Estado = { ok: false, mensaje: "" };

// useFormStatus tiene que estar en un hijo del <form>
function BotonFirmar() {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} className="rounded bg-indigo-600 px-4 py-2 text-white disabled:opacity-50">
      {pending ? "Firmando…" : "Firmar"}
    </button>
  );
}

// reto: caracteres restantes en vivo. Es lo unico que necesita ser cliente ahi (el estado del input)
function CampoMensaje({ inicialTexto }: { inicialTexto: string }) {
  const [texto, setTexto] = useState(inicialTexto);
  return (
    <div>
      <textarea
        name="mensaje"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        maxLength={MAX}
        rows={3}
        placeholder="Tu mensaje"
        className="w-full rounded border px-3 py-2"
      />
      <p className="text-xs text-gray-500">{MAX - texto.length} caracteres restantes</p>
    </div>
  );
}

export default function FormularioVisita() {
  const [estado, accion] = useActionState(firmar, inicial);
  return (
    // la key repone los campos con lo que devolvio la accion (vacios si fue bien)
    <form key={estado.mensaje + (estado.texto ?? "")} action={accion} className="space-y-3">
      <input name="autor" defaultValue={estado.autor ?? ""} placeholder="Tu nombre" className="w-full rounded border px-3 py-2" />
      <CampoMensaje inicialTexto={estado.texto ?? ""} />
      <BotonFirmar />
      {estado.mensaje && (
        <p role="status" className={estado.ok ? "text-green-700" : "text-red-600"}>{estado.mensaje}</p>
      )}
    </form>
  );
}
