import type { Metadata } from "next";
import Link from "next/link";

// identidad de la revista: metadatos globales de la seccion y cabecera comun
export const metadata: Metadata = {
  title: { default: "La Gaceta", template: "%s · La Gaceta" },
  description: "La Gaceta: mini-revista hecha con Next.js 16.",
  openGraph: { title: "La Gaceta", description: "Mini-revista hecha con Next.js 16", type: "website" },
};

export default function GacetaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-stone-50">
      <header className="border-b-4 border-double border-stone-800 py-6 text-center">
        <Link href="/gaceta" className="font-serif text-5xl font-black tracking-tight text-stone-900">
          La Gaceta 🗞️
        </Link>
        <p className="mt-1 text-sm italic text-stone-600">La revista que se renueva cada minuto</p>
      </header>
      <div className="mx-auto max-w-4xl p-6">{children}</div>
    </div>
  );
}
