import { Suspense } from "react";
import SlowBlock from "./SlowBlock";
import UsersBlock from "./UsersBlock";

// la variante no-store ya hace la ruta dinamica; lo dejo explicito
export const dynamic = "force-dynamic";

export default function UsersPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Usuarios</h1>
      <p className="mt-1 text-slate-600">Recarga varias veces y mira la cabecera date de cada bloque.</p>

      {/* ejercicio 5: las tres variantes de cache */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <UsersBlock mode="no-store" title="cache: no-store" />
        <UsersBlock mode="revalidate-30" title="revalidate: 30" />
        <UsersBlock mode="default" title="sin opciones" />
      </div>

      {/* ejercicio 6: el bloque lento va en Suspense y no retrasa al resto */}
      <div className="mt-6">
        <Suspense fallback={<p className="animate-pulse rounded-lg border p-4 text-slate-500">Cargando estadísticas…</p>}>
          <SlowBlock />
        </Suspense>
      </div>
    </section>
  );
}
