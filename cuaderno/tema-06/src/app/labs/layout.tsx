import Link from "next/link";

// calentamiento 1.2: layout anidado, solo envuelve a las rutas de /labs
export default function LabsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[70vh]">
      <aside className="w-48 border-r bg-slate-50 p-4">
        <p className="mb-2 text-xs font-semibold uppercase text-slate-500">Laboratorios</p>
        <ul className="space-y-1">
          <li><Link href="/labs/colores" className="text-indigo-600 hover:underline">Colores</Link></li>
          <li><Link href="/labs/tipografia" className="text-indigo-600 hover:underline">Tipografía</Link></li>
        </ul>
      </aside>
      <section className="flex-1 p-8">{children}</section>
    </div>
  );
}
