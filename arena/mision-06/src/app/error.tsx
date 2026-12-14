"use client";
// red de seguridad para cualquier error que no recoja un error.tsx mas cercano
type Props = { error: Error & { digest?: string }; retry: () => void };

export default function AppError({ error, retry }: Props) {
  return (
    <div role="alert" className="flex flex-col items-center gap-4 py-20 text-center">
      <h1 className="font-serif text-3xl text-gold">Algo se ha torcido en la biblioteca</h1>
      {error.digest && <p className="text-xs text-mist">Código: {error.digest}</p>}
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-md bg-arcane px-4 py-2 font-semibold text-ink hover:bg-gold"
      >
        Reintentar
      </button>
    </div>
  );
}
