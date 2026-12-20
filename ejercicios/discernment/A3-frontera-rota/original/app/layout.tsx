'use client';

import './globals.css';
import { useState } from 'react';
import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <html lang="es">
      <head>
        <title>NebulaShop</title>
      </head>
      <body>
        <header className="header">
          <Link href="/" className="logo">
            NebulaShop
          </Link>
          <button onClick={() => setMenuOpen(!menuOpen)}>Menú</button>
          {menuOpen && (
            <nav className="menu">
              <Link href="/">Catálogo</Link>
              <Link href="/producto/1">Oferta del día</Link>
            </nav>
          )}
        </header>
        <main>{children}</main>
        <footer>© 2026 NebulaShop</footer>
      </body>
    </html>
  );
}
