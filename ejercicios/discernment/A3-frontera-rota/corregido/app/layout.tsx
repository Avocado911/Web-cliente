import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';

// pecado 2 arreglado: el layout vuelve a ser Server Component (sin 'use client'),
// asi que puede exportar metadata y no manda su codigo al navegador
export const metadata: Metadata = {
  title: { default: 'NebulaShop', template: '%s | NebulaShop' },
  description: 'Catalogo de NebulaShop',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="header">
          <Link href="/" className="logo">
            NebulaShop
          </Link>
          {/* el menu era la unica excusa del 'use client': <details> abre y cierra sin JavaScript */}
          <details>
            <summary>Menú</summary>
            <nav className="menu">
              <Link href="/">Catálogo</Link>
              <Link href="/producto/1">Oferta del día</Link>
            </nav>
          </details>
        </header>
        <main>{children}</main>
        <footer>© 2026 NebulaShop</footer>
      </body>
    </html>
  );
}
