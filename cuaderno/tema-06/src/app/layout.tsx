import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Cuaderno 6 · Next.js", template: "%s | Cuaderno 6" },
  description: "Cuaderno de ejercicios 6: Next.js 16 con App Router.",
};

// calentamiento 1.1: la barra vive en el layout raiz y por eso sale en todas las paginas
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="font-sans antialiased">
        <nav className="flex gap-6 bg-slate-900 px-6 py-3 text-sm text-slate-100">
          <Link href="/" className="hover:text-amber-300">Inicio</Link>
          <Link href="/mision" className="hover:text-amber-300">Misión</Link>
          <Link href="/bitacora" className="hover:text-amber-300">Bitácora</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
