import EnlaceActivo from "@/components/EnlaceActivo";

// el layout de /portfolio envuelve solo esta seccion (no toca al resto del cuaderno)
export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-4xl p-8">
      <header className="mb-8 flex items-center justify-between border-b pb-4">
        <strong className="text-xl">Alfredo Muñoz Ortiz · Portfolio</strong>
        <nav className="flex gap-5 text-sm">
          <EnlaceActivo href="/portfolio">Inicio</EnlaceActivo>
          <EnlaceActivo href="/portfolio/proyectos">Proyectos</EnlaceActivo>
          <EnlaceActivo href="/portfolio/contacto">Contacto</EnlaceActivo>
        </nav>
      </header>
      {children}
    </div>
  );
}
