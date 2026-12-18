import { useState } from 'react'
import Ejercicio01 from './ejercicio-01/Ejercicio01.jsx'
import Ejercicio02 from './ejercicio-02/Ejercicio02.jsx'
import Ejercicio03 from './ejercicio-03/Ejercicio03.jsx'
import Ejercicio04 from './ejercicio-04/Ejercicio04.jsx'
import Ejercicio05 from './ejercicio-05/Ejercicio05.jsx'
import Ejercicio06 from './ejercicio-06/Ejercicio06.jsx'
import Ejercicio07 from './ejercicio-07/Ejercicio07.jsx'
import Ejercicio08 from './ejercicio-08/Ejercicio08.jsx'
import Ejercicio09 from './ejercicio-09/Ejercicio09.jsx'
import Ejercicio10 from './ejercicio-10/Ejercicio10.jsx'
import Ejercicio11 from './ejercicio-11/Ejercicio11.jsx'

// cada ejercicio se importa arriba y se registra aqui con su titulo
const EXERCISES = [
  { id: 'ej-01', title: '1 · Instalación', Component: Ejercicio01 },
  { id: 'ej-02', title: '2 · Botones por estado', Component: Ejercicio02 },
  { id: 'ej-03', title: '3 · Tarjeta de producto', Component: Ejercicio03 },
  { id: 'ej-04', title: '4 · Navbar responsiva', Component: Ejercicio04 },
  { id: 'ej-05', title: '5 · Grid de tarjetas', Component: Ejercicio05 },
  { id: 'ej-06', title: '6 · Efecto group', Component: Ejercicio06 },
  { id: 'ej-07', title: '7 · Personalización con @theme', Component: Ejercicio07 },
  { id: 'ej-08', title: '8 · Modo oscuro', Component: Ejercicio08 },
  { id: 'ej-09', title: '9 · Auditoría visual', Component: Ejercicio09 },
  { id: 'ej-10', title: '10 · Botón con cn()', Component: Ejercicio10 },
  { id: 'ej-11', title: '11 · Mini dashboard (reto)', Component: Ejercicio11 },
]

export default function App() {
  const [active, setActive] = useState(EXERCISES[0].id)
  // el ejercicio que se ve se deriva del id: no se guarda el objeto entero en estado
  const { Component, title } = EXERCISES.find((e) => e.id === active)

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <nav
        aria-label="Ejercicios"
        className="flex flex-row gap-2 overflow-x-auto border-b border-slate-300 bg-white p-3 lg:w-64 lg:shrink-0 lg:flex-col lg:overflow-visible lg:border-r lg:border-b-0 dark:border-slate-700 dark:bg-slate-950"
      >
        <h1 className="hidden px-2 pb-2 text-lg font-bold lg:block">Ejercicios · Tema 5</h1>
        {EXERCISES.map((e) => (
          <button
            key={e.id}
            onClick={() => setActive(e.id)}
            aria-current={e.id === active ? 'page' : undefined}
            className={
              'rounded-lg px-3 py-2 text-left text-sm font-medium whitespace-nowrap focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:outline-hidden ' +
              (e.id === active
                ? 'bg-violet-700 text-white'
                : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800')
            }
          >
            {e.title}
          </button>
        ))}
      </nav>
      <main className="min-w-0 flex-1 p-4 sm:p-8" aria-label={title}>
        <Component />
      </main>
    </div>
  )
}
