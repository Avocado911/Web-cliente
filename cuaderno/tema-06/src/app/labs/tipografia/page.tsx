const sizes = ["text-sm", "text-base", "text-xl", "text-3xl"];

export default function TipografiaPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Tipografía</h1>
      <div className="mt-4 space-y-2">
        {sizes.map((s) => (
          <p key={s} className={s}>
            Texto con la clase {s}
          </p>
        ))}
      </div>
    </div>
  );
}
