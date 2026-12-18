// va dentro del grupo (portada): asi solo afecta a la portada y el detalle puede dar 404 real
export default function Loading() {
  return (
    <div className="animate-pulse space-y-4">
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="h-20 rounded bg-stone-200" />
      ))}
    </div>
  );
}
