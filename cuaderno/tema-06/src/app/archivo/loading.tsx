// esqueleto con Tailwind: solo se ve en /archivo
export default function Loading() {
  return (
    <div className="animate-pulse space-y-3 p-8" aria-label="Cargando">
      <div className="h-8 w-1/3 rounded bg-gray-200" />
      <div className="h-4 w-2/3 rounded bg-gray-200" />
      <div className="h-4 w-1/2 rounded bg-gray-200" />
    </div>
  );
}
