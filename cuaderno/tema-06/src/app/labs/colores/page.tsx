// muestras de color con clases de Tailwind
const swatches = ["bg-red-500", "bg-amber-400", "bg-emerald-500", "bg-sky-500", "bg-violet-500"];

export default function ColoresPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Colores</h1>
      <div className="mt-4 flex gap-3">
        {swatches.map((c) => (
          <div key={c} className={`h-16 w-16 rounded ${c}`} title={c} />
        ))}
      </div>
    </div>
  );
}
