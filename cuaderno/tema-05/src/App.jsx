import { useState } from 'react'
import BotonCaptura from './nivel-1/1-1-boton-captura/BotonCaptura.jsx'
import Traductor from './nivel-1/1-2-traductor/Traductor.jsx'
import TarjetaRota from './nivel-1/1-3-tarjeta-rota/TarjetaRota.jsx'
import AlertaDemo from './nivel-1/1-4-alerta/AlertaDemo.jsx'
import Lumen from './misiones/lumen/Lumen.jsx'
import DevFolio from './misiones/devfolio/DevFolio.jsx'
import Showcase from './misiones/aurora/Showcase.jsx'
import PulseBoard from './reto/PulseBoard.jsx'
import { useTheme } from './theme.js'

// full: true = la pagina ocupa todo el ancho (landing y dashboard), sin el margen del cuaderno
const EXERCISES = [
  { id: '1-1', title: '1.1 Botón de la captura', Component: BotonCaptura },
  { id: '1-2', title: '1.2 Traductor humano', Component: Traductor },
  { id: '1-3', title: '1.3 Tarjeta rota', Component: TarjetaRota },
  { id: '1-4', title: '1.4 Alerta', Component: AlertaDemo },
  { id: 'lumen', title: 'Misión 1 · Lumen', Component: Lumen, full: true },
  { id: 'devfolio', title: 'Misión 2 · DevFolio', Component: DevFolio },
  { id: 'aurora', title: 'Misión 3 · Aurora UI', Component: Showcase },
  { id: 'reto', title: 'Reto · PulseBoard', Component: PulseBoard, full: true },
]

export default function App() {
  const [active, setActive] = useState(EXERCISES[0].id)
  const { dark, toggle } = useTheme()
  const { Component, full } = EXERCISES.find((e) => e.id === active)

  return (
    <div className="min-h-screen">
      <nav
        aria-label="Ejercicios"
        className="flex items-center gap-2 overflow-x-auto border-b border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-950"
      >
        <h1 className="shrink-0 pr-2 text-sm font-bold">Cuaderno 5</h1>
        {EXERCISES.map((e) => (
          <button
            key={e.id}
            onClick={() => setActive(e.id)}
            aria-current={e.id === active ? 'page' : undefined}
            className={
              'shrink-0 rounded-lg px-3 py-2 text-sm font-medium focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:outline-hidden ' +
              (e.id === active
                ? 'bg-violet-700 text-white'
                : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800')
            }
          >
            {e.title}
          </button>
        ))}
        <button
          onClick={toggle}
          aria-label={dark ? 'Activar modo claro' : 'Activar modo oscuro'}
          className="ml-auto size-11 shrink-0 rounded-lg hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:outline-hidden dark:hover:bg-slate-800"
        >
          <span aria-hidden="true">{dark ? '☀️' : '🌙'}</span>
        </button>
      </nav>
      <main className={full ? '' : 'p-4 sm:p-8'}>
        <Component />
      </main>
    </div>
  )
}
