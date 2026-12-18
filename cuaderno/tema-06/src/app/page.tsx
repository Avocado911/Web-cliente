import Link from "next/link";

// indice de todo el cuaderno: cada entrada es una ruta
const sections = [
  { title: "Calentamientos (nivel 1)", items: [
    ["/mision", "1.1 Rutas y Link (/mision y /bitacora)"],
    ["/labs/colores", "1.2 Layout anidado (/labs)"],
    ["/invitado/ada", "1.3 Ruta dinámica con await params"],
    ["/archivo", "1.4 loading.tsx"],
  ] },
  { title: "Misiones (nivel 2)", items: [
    ["/portfolio", "Misión 1 · Operación Portfolio"],
    ["/bazar", "Misión 2 · El bazar galáctico"],
    ["/visitas", "Misión 3 · El libro de visitas"],
  ] },
  { title: "Reto jefe (nivel 3)", items: [["/gaceta", "La Gaceta"]] },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-4xl font-bold">Cuaderno 6 · Next.js 16</h1>
      <p className="mt-1 text-slate-600">Alfredo Muñoz Ortiz</p>
      {sections.map((s) => (
        <section key={s.title} className="mt-8">
          <h2 className="text-xl font-semibold">{s.title}</h2>
          <ul className="mt-2 space-y-1">
            {s.items.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-indigo-600 hover:underline">{label}</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
