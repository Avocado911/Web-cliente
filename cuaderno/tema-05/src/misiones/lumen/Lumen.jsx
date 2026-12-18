import { useTheme } from '../../theme.js'

// datos en arrays para pintar con .map()
const FEATURES = [
  {
    id: 'plan',
    icon: '📅',
    title: 'Planificador',
    text: 'Reparte tus asignaturas por semanas y recibe un plan realista cada lunes.',
  },
  {
    id: 'focus',
    icon: '🎯',
    title: 'Modo foco',
    text: 'Sesiones de estudio con pausas guiadas y sin notificaciones que distraigan.',
  },
  {
    id: 'stats',
    icon: '📈',
    title: 'Estadísticas',
    text: 'Mira cuántas horas llevas y qué hábitos te funcionan de verdad.',
  },
]

const PLANS = [
  {
    id: 'free',
    name: 'Gratis',
    price: '0 €',
    perks: ['1 asignatura', 'Modo foco básico', 'Estadísticas de la semana'],
    featured: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '5 €',
    perks: ['Asignaturas ilimitadas', 'Modo foco avanzado', 'Estadísticas completas', 'Recordatorios'],
    featured: true,
  },
  {
    id: 'team',
    name: 'Grupo',
    price: '12 €',
    perks: ['Hasta 5 personas', 'Calendario compartido', 'Todo lo de Pro'],
    featured: false,
  },
]

function ThemeButton() {
  const { dark, toggle } = useTheme()
  return (
    // boton fijo arriba a la derecha; boton de icono con aria-label
    <button
      onClick={toggle}
      aria-label={dark ? 'Activar modo claro' : 'Activar modo oscuro'}
      className="fixed top-4 right-4 z-20 size-11 rounded-full border border-slate-300 bg-white text-xl shadow-md transition hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:outline-hidden dark:border-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700"
    >
      <span aria-hidden="true">{dark ? '☀️' : '🌙'}</span>
    </button>
  )
}

function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-linear-to-b from-violet-50 to-white px-6 py-16 text-center dark:from-slate-950 dark:to-slate-900">
      <p className="mb-4 rounded-full bg-violet-100 px-4 py-1 text-sm font-semibold text-violet-800 dark:bg-violet-950 dark:text-violet-300">
        💡 Lumen · hábitos de estudio
      </p>
      <h1 className="max-w-3xl bg-linear-to-r from-violet-700 to-fuchsia-600 bg-clip-text text-4xl font-extrabold text-transparent md:text-6xl dark:from-violet-300 dark:to-fuchsia-300">
        Estudia con calma, aprueba con ganas
      </h1>
      <p className="mt-6 max-w-xl text-lg text-slate-600 dark:text-slate-300">
        Lumen convierte tus asignaturas en un plan semanal y te acompaña con hábitos pequeños que se mantienen.
      </p>
      {/* en movil los botones se apilan; desde sm: van en fila */}
      <div className="mt-10 flex w-full max-w-sm flex-col gap-4 sm:max-w-none sm:flex-row sm:justify-center">
        <a
          href="#precios"
          className="rounded-xl bg-violet-700 px-8 py-3 font-semibold text-white shadow-md transition hover:bg-violet-800 focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 focus-visible:outline-hidden dark:ring-offset-slate-900"
        >
          Empezar gratis
        </a>
        <a
          href="#features"
          className="rounded-xl border-2 border-violet-700 px-8 py-3 font-semibold text-violet-800 transition hover:bg-violet-100 focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 focus-visible:outline-hidden dark:border-violet-300 dark:text-violet-200 dark:ring-offset-slate-900 dark:hover:bg-slate-800"
        >
          Ver cómo funciona
        </a>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section id="features" className="bg-white px-6 py-20 dark:bg-slate-900">
      <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-slate-100">Todo lo que necesitas</h2>
      {/* 1 columna en movil, 3 desde lg:; las tarjetas del grid se estiran a la misma altura */}
      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <article
            key={f.id}
            className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800"
          >
            <span aria-hidden="true" className="text-4xl">
              {f.icon}
            </span>
            <h3 className="mt-4 text-xl font-semibold text-slate-900 dark:text-slate-100">{f.title}</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">{f.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="precios" className="bg-slate-100 px-6 py-20 dark:bg-slate-950">
      <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-slate-100">Precios</h2>
      <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-3">
        {PLANS.map((p) => (
          <article
            key={p.id}
            className={
              'relative flex flex-col rounded-2xl bg-white p-8 shadow-md dark:bg-slate-900 ' +
              (p.featured
                ? 'border-2 border-violet-600 lg:scale-105 dark:border-violet-400'
                : 'border border-slate-200 dark:border-slate-700')
            }
          >
            {p.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-violet-700 px-3 py-1 text-xs font-bold text-white">
                Recomendado
              </span>
            )}
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{p.name}</h3>
            <p className="mt-4 text-4xl font-extrabold text-slate-900 dark:text-slate-100">
              {p.price}
              <span className="text-base font-medium text-slate-600 dark:text-slate-300"> /mes</span>
            </p>
            <ul className="mt-6 flex-1 space-y-2 text-slate-600 dark:text-slate-300">
              {p.perks.map((perk) => (
                <li key={perk}>✓ {perk}</li>
              ))}
            </ul>
            <a
              href="#"
              className="mt-8 rounded-xl bg-violet-700 px-6 py-3 text-center font-semibold text-white transition hover:bg-violet-800 focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 focus-visible:outline-hidden dark:ring-offset-slate-900"
            >
              Elegir {p.name}
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default function Lumen() {
  return (
    <div className="overflow-x-clip">
      <ThemeButton />
      <Hero />
      <Features />
      <Pricing />
      <footer className="bg-white px-6 py-8 text-center text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-300">
        © 2026 Lumen · Hecho para estudiar mejor
      </footer>
    </div>
  )
}
