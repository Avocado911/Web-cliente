// calentamiento 1.3: params es una promesa en Next 16, hay que esperarla
// (si se quita el await, nombre sale undefined y TypeScript marca error porque
// Promise no tiene la propiedad nombre; en Next 16 ya no hay acceso sincrono)
export default async function InvitadoPage({ params }: { params: Promise<{ nombre: string }> }) {
  const { nombre: raw } = await params;
  // la url llega codificada (acentos, espacios): la decodifico
  const nombre = decodeURIComponent(raw);
  // reto: primera letra en mayuscula solo con TypeScript/JS, sin CSS
  const capitalized = nombre.charAt(0).toUpperCase() + nombre.slice(1);

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Bienvenida a la base, {nombre} 🛰️</h1>
      <p className="mt-2 text-slate-600">Con la primera letra en mayúscula: {capitalized}</p>
    </main>
  );
}
