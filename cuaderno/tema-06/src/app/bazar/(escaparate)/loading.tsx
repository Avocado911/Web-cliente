// solo para el escaparate: la ficha [id] queda fuera del grupo para poder dar 404 real
export default function Loading() {
  return (
    <main className="mx-auto max-w-5xl animate-pulse p-8">
      <div className="h-8 w-1/3 rounded bg-gray-200" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-48 rounded-lg bg-gray-200" />
        ))}
      </div>
    </main>
  );
}
