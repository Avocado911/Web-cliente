import { useState } from 'react'

const LINKS = ['Inicio', 'Productos', 'Precios', 'Contacto']

export default function Ejercicio04() {
  // en movil los enlaces estan ocultos: este estado solo abre el menu desplegable
  const [open, setOpen] = useState(false)

  return (
    <header className="rounded-xl bg-white shadow dark:bg-slate-950">
      <nav aria-label="Principal" className="flex items-center justify-between px-5 py-3">
        <a href="#" className="text-xl font-bold text-violet-700 dark:text-violet-300">
          Logo
        </a>
        {/* hidden en movil, flex a partir de md: */}
        <ul className="hidden gap-6 md:flex">
          {LINKS.map((link) => (
            <li key={link}>
              <a
                href="#"
                className="font-medium text-slate-700 hover:text-violet-700 focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:outline-hidden dark:text-slate-300 dark:hover:text-violet-300"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
        <button
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
          aria-expanded={open}
          className="size-11 rounded-lg text-2xl hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:outline-hidden md:hidden dark:hover:bg-slate-800"
        >
          ☰
        </button>
      </nav>
      {open && (
        <ul className="flex flex-col gap-1 border-t border-slate-200 p-3 md:hidden dark:border-slate-700">
          {LINKS.map((link) => (
            <li key={link}>
              <a href="#" className="block rounded-lg px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800">
                {link}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
