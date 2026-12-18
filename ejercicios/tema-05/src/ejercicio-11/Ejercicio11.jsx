import { useState } from 'react'
import Boton from '../ejercicio-10/Boton.jsx'
import StatCard from './StatCard.jsx'

const STATS = [
  { id: 'users', label: 'Usuarios activos', value: '12.480', change: 8.2 },
  { id: 'sales', label: 'Ventas del mes', value: '34.920 €', change: 12.5 },
  { id: 'orders', label: 'Pedidos', value: '1.208', change: -3.1 },
  { id: 'rate', label: 'Conversión', value: '4,6 %', change: 0.4 },
]

export default function Ejercicio11() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  function toggleTheme() {
    document.documentElement.classList.toggle('dark')
    setDark(document.documentElement.classList.contains('dark'))
  }

  return (
    <div className="rounded-xl bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <header className="sticky top-0 z-10 flex items-center justify-between rounded-t-xl border-b border-gray-200 bg-white/90 px-5 py-3 backdrop-blur dark:border-gray-800 dark:bg-gray-900/90">
        <h2 className="text-xl font-bold">Mini dashboard</h2>
        <Boton
          variante="secundario"
          onClick={toggleTheme}
          className="dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600"
        >
          {dark ? 'Modo claro' : 'Modo oscuro'}
        </Boton>
      </header>
      <div className="p-5">
        {/* rejilla responsiva: 1 columna, 2 en sm y 4 en lg */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s) => (
            <StatCard key={s.id} label={s.label} value={s.value} change={s.change} />
          ))}
        </div>
        <section className="mt-6 rounded-xl bg-white p-5 shadow dark:bg-gray-900">
          <h3 className="font-semibold">Actividad reciente</h3>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Haz scroll: la cabecera se queda fija arriba gracias a sticky top-0.
          </p>
          <div className="mt-4 h-96 rounded-lg bg-linear-to-b from-violet-100 to-violet-300 dark:from-violet-950 dark:to-violet-800" />
        </section>
      </div>
    </div>
  )
}
