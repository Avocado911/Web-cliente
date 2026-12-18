import Link from "next/link";
import { contarComentarios } from "@/lib/gaceta";

// bloque secundario y lento: va en Suspense para que la portada no espere por el
export default async function MasComentados() {
  await new Promise((r) => setTimeout(r, 1500));
  const top = contarComentarios();
  return (
    <aside className="rounded-lg border bg-amber-50 p-4">
      <h2 className="font-semibold">Lo más comentado</h2>
      {top.length === 0 ? (
        <p className="text-sm text-gray-600">Aún no hay comentarios. ¡Sé el primero!</p>
      ) : (
        <ol className="mt-1 list-decimal pl-5 text-sm">
          {top.map((t) => (
            <li key={t.id}>
              <Link href={`/gaceta/${t.id}`} className="underline">Artículo {t.id}</Link> · {t.total} comentarios
            </li>
          ))}
        </ol>
      )}
    </aside>
  );
}
