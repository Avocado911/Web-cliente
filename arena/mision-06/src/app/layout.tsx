import type { Metadata } from "next";
import Link from "next/link";
import NavLink from "@/components/NavLink";
import "./globals.css";

// metadatos por defecto; cada pagina pone su titulo y el template lo completa
export const metadata: Metadata = {
  title: { default: "Biblioteca Arcana", template: "%s · Biblioteca Arcana" },
  description: "Catálogo de la Biblioteca Arcana hecho con Next.js 16: estanterías, fichas y donaciones.",
};

// layout raiz: Server Component. Solo NavLink es de cliente (sabe que ruta esta activa)
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="flex min-h-screen flex-col antialiased">
        <header className="border-b border-line">
          <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4">
            <Link href="/" className="mr-auto font-serif text-2xl text-gold">
              🔮 Biblioteca Arcana
            </Link>
            <NavLink href="/libros">Catálogo</NavLink>
            <NavLink href="/estanteria">Mi estantería</NavLink>
            <NavLink href="/donar">Donar un libro</NavLink>
          </nav>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>

        <footer className="border-t border-line px-4 py-6 text-center text-sm text-mist">
          M6 · Boss Final · Alfredo Muñoz Ortiz · portadas y fichas de{" "}
          <a className="underline hover:text-vellum" href="https://openlibrary.org">
            OpenLibrary
          </a>
        </footer>
      </body>
    </html>
  );
}
