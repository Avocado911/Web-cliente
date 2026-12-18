import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

// ejercicio 7: metadata estatica del layout raiz
export const metadata: Metadata = {
  title: {
    default: "Ejercicios Tema 6 · Next.js",
    template: "%s | Ejercicios Tema 6",
  },
  description: "Ejercicios propuestos de la unidad 6 (Next.js 16, App Router).",
};

// enlaces de la barra: Link evita la recarga completa al navegar
const links = [
  { href: "/", label: "Inicio" },
  { href: "/sobre-mi", label: "Sobre mí" },
  { href: "/contacto", label: "Contacto" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/productos", label: "Productos" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/usuarios", label: "Usuarios" },
  { href: "/tareas", label: "Tareas" },
  { href: "/tareas-api", label: "API tareas" },
  { href: "/blog", label: "Blog" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="font-sans antialiased">
        <nav className="flex flex-wrap gap-4 border-b bg-white px-6 py-3 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-slate-700 hover:text-indigo-600 hover:underline">
              {l.label}
            </Link>
          ))}
        </nav>
        <main className="mx-auto max-w-3xl p-6">{children}</main>
      </body>
    </html>
  );
}
