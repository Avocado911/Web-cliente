// esqueleto mientras el servidor prepara el catalogo (Next envuelve la page en <Suspense>)
export default function CatalogLoading() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="Cargando catálogo">
      <div className="h-10 w-64 animate-pulse rounded bg-panel" />
      <div className="h-10 w-full animate-pulse rounded bg-panel" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="aspect-[2/3] animate-pulse rounded-lg bg-panel" />
        ))}
      </div>
    </div>
  );
}
