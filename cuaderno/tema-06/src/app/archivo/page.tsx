// calentamiento 1.4: consulta lenta simulada, mientras tanto sale loading.tsx.
// force-dynamic: si no, Next prerenderiza la pagina en el build y la espera nunca se ve
export const dynamic = "force-dynamic";

export default async function ArchivoPage() {
  await new Promise((r) => setTimeout(r, 2000));
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Archivo</h1>
      <p className="mt-2 text-slate-600">La consulta tardó 2 segundos en el servidor.</p>
    </main>
  );
}
