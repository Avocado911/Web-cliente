"use client";
// cliente solo por usePathname: el servidor no sabe en que ruta esta el usuario
// mientras navega sin recargar, y el layout no se vuelve a pintar al cambiar de pagina
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  // /libros/dune tambien cuenta como "Catalogo"
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={active ? "text-gold" : "text-mist hover:text-vellum"}
    >
      {children}
    </Link>
  );
}
