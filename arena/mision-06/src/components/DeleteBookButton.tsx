"use client";
// cliente: onClick, confirm() del navegador y fetch al API propio
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeleteBookButton({ slug, title }: { slug: string; title: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    if (!confirm(`¿Retirar «${title}» de la biblioteca?`)) return;
    setPending(true);
    setError(null);
    try {
      const res = await fetch(`/api/libros/${slug}`, { method: "DELETE" });
      // 404 tambien vale: si ya no estaba, el resultado es el mismo
      if (res.status === 204 || res.status === 404) {
        router.push("/libros");
        // pide de nuevo los Server Components para que no salga la lista vieja
        router.refresh();
        return;
      }
      const body = await res.json().catch(() => null);
      setError(body?.error ?? `Error ${res.status}`);
    } catch {
      setError("Sin conexión con la biblioteca");
    }
    setPending(false);
  }

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        onClick={handleDelete}
        disabled={pending}
        className="rounded-md border border-ember/60 px-4 py-2 text-ember hover:bg-ember/10 disabled:opacity-50"
      >
        {pending ? "Retirando…" : "Retirar libro"}
      </button>
      {error && (
        <p role="alert" className="text-sm text-ember">
          {error}
        </p>
      )}
    </div>
  );
}
