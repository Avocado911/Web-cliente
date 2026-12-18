import { useState } from 'react'
import Badge from '../misiones/aurora/Badge.jsx'
import Boton from '../misiones/aurora/Boton.jsx'
import { cn } from '../misiones/aurora/cn.js'
import { useTheme } from '../theme.js'

// ---- datos: todo en arrays y pintado con .map() ----
const NAV = [
  { id: 'home', icon: '🏠', label: 'Resumen' },
  { id: 'sales', icon: '💶', label: 'Ventas' },
  { id: 'clients', icon: '👥', label: 'Clientes' },
  { id: 'reports', icon: '📄', label: 'Informes' },
  { id: 'settings', icon: '⚙️', label: 'Ajustes' },
]

const METRICS = [
  { id: 'income', label: 'Ingresos', value: '48.230 €', change: 12.5 },
  { id: 'users', label: 'Usuarios nuevos', value: '1.284', change: 4.3 },
  { id: 'orders', label: 'Pedidos', value: '962', change: -2.1 },
  { id: 'refunds', label: 'Devoluciones', value: '37', change: -8.4 },
]

// alturas como clases completas para que Tailwind las vea
const BARS = [
  { id: 'jan', month: 'Ene', h: 'h-16', value: '12 k' },
  { id: 'feb', month: 'Feb', h: 'h-24', value: '18 k' },
  { id: 'mar', month: 'Mar', h: 'h-20', value: '15 k' },
  { id: 'apr', month: 'Abr', h: 'h-32', value: '24 k' },
  { id: 'may', month: 'May', h: 'h-40', value: '30 k' },
  { id: 'jun', month: 'Jun', h: 'h-36', value: '27 k' },
  { id: 'jul', month: 'Jul', h: 'h-48', value: '36 k' },
]

const TRANSACTIONS = [
  { id: 'T-1042', client: 'Marta Ruiz', date: '2026-12-01', amount: '1.250,00 €', status: 'Pagado', color: 'exito' },
  { id: 'T-1041', client: 'Carlos Vega', date: '2026-12-01', amount: '320,50 €', status: 'Pendiente', color: 'aviso' },
  { id: 'T-1040', client: 'Lucía Prado', date: '2026-11-30', amount: '89,90 €', status: 'Pagado', color: 'exito' },
  { id: 'T-1039', client: 'Iván Soto', date: '2026-11-29', amount: '2.040,00 €', status: 'Fallido', color: 'error' },
  { id: 'T-1038', client: 'Nora Gil', date: '2026-11-28', amount: '615,75 €', status: 'Pendiente', color: 'aviso' },
]

// ---- componentes reutilizables ----
function Sidebar({ active, onSelect }) {
  return (
    // oculta en movil, visible desde lg:; sticky para que quede fija a la izquierda
    <aside className="w-sidebar sticky top-0 hidden h-screen shrink-0 flex-col border-r border-gray-200 bg-white p-4 lg:flex dark:border-gray-800 dark:bg-gray-900">
      <p className="text-pulse px-3 py-2 text-xl font-extrabold dark:text-indigo-300">
        <span aria-hidden="true">⚡ </span>PulseBoard
      </p>
      <nav aria-label="Secciones" className="mt-6 flex flex-col gap-1">
        {NAV.map((item) => (
          <a
            key={item.id}
            href="#"
            onClick={(e) => {
              e.preventDefault()
              onSelect(item.id)
            }}
            aria-current={item.id === active ? 'page' : undefined}
            className={cn(
              'focus-visible:ring-pulse flex items-center gap-3 rounded-lg px-3 py-2 font-medium transition focus-visible:ring-2 focus-visible:outline-hidden dark:focus-visible:ring-indigo-300',
              item.id === active
                ? 'bg-pulse text-white dark:bg-indigo-300 dark:text-gray-900'
                : 'hover:bg-pulse-soft text-gray-700 dark:text-gray-300 dark:hover:bg-gray-800',
            )}
          >
            <span aria-hidden="true">{item.icon}</span>
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  )
}

function Topbar() {
  const { dark, toggle } = useTheme()
  return (
    <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-gray-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-gray-800 dark:bg-gray-900/90">
      <h2 className="text-lg font-bold">Resumen</h2>
      {/* buscador decorativo */}
      <div className="ml-auto min-w-0 flex-1 sm:max-w-xs">
        <label htmlFor="search" className="sr-only">
          Buscar
        </label>
        <input
          id="search"
          type="search"
          placeholder="Buscar…"
          className="focus-visible:ring-pulse w-full rounded-lg border border-gray-400 bg-white px-3 py-1.5 text-sm placeholder:text-gray-500 focus-visible:ring-2 focus-visible:outline-hidden dark:border-gray-600 dark:bg-gray-800 dark:placeholder:text-gray-400 dark:focus-visible:ring-indigo-300"
        />
      </div>
      <Boton
        variante="fantasma"
        onClick={toggle}
        aria-label={dark ? 'Activar modo claro' : 'Activar modo oscuro'}
        className="size-11 shrink-0 px-0 py-0"
      >
        <span aria-hidden="true">{dark ? '☀️' : '🌙'}</span>
      </Boton>
      <img
        src="https://picsum.photos/seed/avatar-pulse/80"
        alt="Tu avatar"
        className="size-10 shrink-0 rounded-full object-cover"
      />
    </header>
  )
}

function MetricCard({ label, value, change }) {
  const positive = change >= 0
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
      <p className="text-sm font-medium text-gray-600 dark:text-gray-300">{label}</p>
      <p className="mt-2 text-3xl font-bold tabular-nums">{value}</p>
      {/* signo y flecha ademas del color */}
      <p
        className={cn(
          'mt-2 text-sm font-semibold tabular-nums',
          positive ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400',
        )}
      >
        {positive ? '▲ +' : '▼ −'}
        {Math.abs(change).toFixed(1).replace('.', ',')} %
      </p>
    </article>
  )
}

function BarChart() {
  return (
    <section
      aria-labelledby="chart-title"
      className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
    >
      <h3 id="chart-title" className="font-semibold">
        Ingresos por mes
      </h3>
      {/* grafico simulado: divs de alturas distintas alineados abajo */}
      <ul className="mt-6 flex h-56 items-end gap-2">
        {BARS.map((b) => (
          <li key={b.id} className="group flex flex-1 flex-col items-center justify-end gap-1">
            <span className="text-xs font-medium text-gray-600 tabular-nums opacity-0 transition group-hover:opacity-100 dark:text-gray-300">
              {b.value}
            </span>
            <div
              className={cn(
                'group-hover:bg-pulse w-full rounded-t-md bg-indigo-300 transition-colors dark:bg-indigo-400/50 dark:group-hover:bg-indigo-300',
                b.h,
              )}
            />
            <span className="text-xs text-gray-600 dark:text-gray-300">{b.month}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function TransactionsTable() {
  return (
    <section
      aria-labelledby="tx-title"
      className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
    >
      <h3 id="tx-title" className="font-semibold">
        Últimas transacciones
      </h3>
      {/* el scroll, si hiciera falta, es de la tabla y no de la pagina */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-gray-600 dark:text-gray-300">
            <tr>
              <th scope="col" className="py-2 pr-4 font-medium">
                Cliente
              </th>
              <th scope="col" className="hidden py-2 pr-4 font-medium sm:table-cell">
                Fecha
              </th>
              <th scope="col" className="py-2 pr-4 text-right font-medium">
                Importe
              </th>
              <th scope="col" className="py-2 font-medium">
                Estado
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {TRANSACTIONS.map((t) => (
              <tr key={t.id} className="hover:bg-pulse-soft transition-colors dark:hover:bg-gray-800">
                <td className="py-3 pr-4 font-medium">{t.client}</td>
                <td className="hidden py-3 pr-4 text-gray-600 tabular-nums sm:table-cell dark:text-gray-300">
                  {t.date}
                </td>
                <td className="py-3 pr-4 text-right tabular-nums">{t.amount}</td>
                <td className="py-3">
                  <Badge color={t.color}>{t.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default function PulseBoard() {
  const [active, setActive] = useState('home')
  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <Sidebar active={active} onSelect={setActive} />
      <div className="min-w-0 flex-1">
        <Topbar />
        <main className="space-y-6 p-4 sm:p-6">
          {/* en movil todo en una columna; 2 en sm y 4 en xl */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {METRICS.map((m) => (
              <MetricCard key={m.id} label={m.label} value={m.value} change={m.change} />
            ))}
          </div>
          <BarChart />
          <TransactionsTable />
        </main>
      </div>
    </div>
  )
}
