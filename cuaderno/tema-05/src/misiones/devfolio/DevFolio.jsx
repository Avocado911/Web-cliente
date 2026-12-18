import { useState } from 'react'

// datos: cada proyecto con su imagen (picsum), descripcion y etiquetas
const PROJECTS = [
  {
    id: 1,
    title: 'Cronos',
    text: 'Gestor de tareas con tablero kanban.',
    image: 'https://picsum.photos/seed/cronos/600/400',
    tags: ['React', 'Tailwind'],
  },
  {
    id: 2,
    title: 'Atlas',
    text: 'Mapa interactivo de rutas de senderismo.',
    image: 'https://picsum.photos/seed/atlas/600/400',
    tags: ['JavaScript', 'API'],
  },
  {
    id: 3,
    title: 'Brisa',
    text: 'Panel del tiempo con previsión semanal.',
    image: 'https://picsum.photos/seed/brisa/600/400',
    tags: ['React', 'API'],
  },
  {
    id: 4,
    title: 'Pixel',
    text: 'Editor de pixel art en el navegador.',
    image: 'https://picsum.photos/seed/pixel/600/400',
    tags: ['JavaScript'],
  },
  {
    id: 5,
    title: 'Nova',
    text: 'Landing de una app de meditación.',
    image: 'https://picsum.photos/seed/nova/600/400',
    tags: ['Tailwind'],
  },
  {
    id: 6,
    title: 'Eco',
    text: 'Tienda de productos sostenibles.',
    image: 'https://picsum.photos/seed/eco/600/400',
    tags: ['React', 'Tailwind', 'API'],
  },
]

// etiquetas unicas calculadas de los datos (no hace falta guardarlas en estado)
const TAGS = ['Todos', ...new Set(PROJECTS.flatMap((p) => p.tags))]

export default function DevFolio() {
  const [tag, setTag] = useState('Todos')
  // la lista visible se deriva del filtro durante el render
  const visible = tag === 'Todos' ? PROJECTS : PROJECTS.filter((p) => p.tags.includes(tag))

  return (
    <section className="mx-auto max-w-6xl">
      <h2 className="text-3xl font-bold">DevFolio</h2>
      <p className="mt-2 text-slate-600 dark:text-slate-300">Mis proyectos. Pasa el ratón por una tarjeta.</p>

      {/* reto: filtro de etiquetas con useState */}
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filtrar por etiqueta">
        {TAGS.map((t) => (
          <button
            key={t}
            onClick={() => setTag(t)}
            aria-pressed={t === tag}
            className={
              'rounded-full px-4 py-1.5 text-sm font-medium transition focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-hidden ' +
              (t === tag
                ? 'bg-indigo-700 text-white'
                : 'bg-white text-slate-700 hover:bg-indigo-100 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700')
            }
          >
            {t}
          </button>
        ))}
      </div>

      {/* rejilla 1 -> 2 (sm:) -> 3 (lg:) columnas */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <a
            key={p.id}
            href="#"
            // toda la reaccion depende del group, ningun hover: suelto en los hijos
            className="group block overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-hidden dark:bg-slate-900 dark:ring-offset-slate-950"
          >
            <div className="relative overflow-hidden">
              <img
                src={p.image}
                alt={`Captura del proyecto ${p.title}`}
                className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
              />
              {/* reto: degradado sobre la imagen solo en hover */}
              <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
            </div>
            <div className="p-5">
              <h3 className="flex items-center justify-between text-xl font-bold transition-colors duration-300 group-hover:text-indigo-700 dark:group-hover:text-indigo-300">
                {p.title}
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{p.text}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
