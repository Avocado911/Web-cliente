// ejercicio 6: bloque "lento" simulado con una espera de 2 segundos
export default async function SlowBlock() {
  await new Promise((r) => setTimeout(r, 2000));
  return (
    <article className="rounded-lg border border-indigo-300 bg-indigo-50 p-4">
      <h2 className="font-semibold">Estadísticas (bloque lento)</h2>
      <p className="mt-2 text-sm">Han pasado 2 segundos en el servidor antes de enviar este trozo.</p>
    </article>
  );
}
