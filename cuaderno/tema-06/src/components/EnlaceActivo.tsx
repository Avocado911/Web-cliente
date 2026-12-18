"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// la unica hoja cliente de la mision 1: necesita usePathname para saber
// la ruta actual y resaltar el enlace. Todo lo demas es Server Component
export default function EnlaceActivo({ href, children }: { href: string; children: React.ReactNode }) {
  const activo = usePathname() === href;
  return (
    <Link href={href} className={activo ? "font-bold underline" : "hover:underline"}>
      {children}
    </Link>
  );
}
