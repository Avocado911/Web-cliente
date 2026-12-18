// ejercicio 6: Next lo usa como fallback de Suspense para toda la pagina mientras llegan los datos
export default function Loading() {
  return <p className="animate-pulse p-8 text-slate-500">Cargando usuarios…</p>;
}
