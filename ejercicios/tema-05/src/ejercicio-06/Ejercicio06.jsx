// group: el hover de TODA la tarjeta cambia al titulo y a la flecha (group-hover:)
export default function Ejercicio06() {
  return (
    <section className="flex justify-center">
      <a
        href="#"
        className="group block w-full max-w-sm rounded-xl bg-white p-6 shadow-md transition hover:shadow-xl focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:outline-hidden dark:bg-slate-950"
      >
        <h3 className="text-xl font-bold transition-colors group-hover:text-violet-700 dark:group-hover:text-violet-300">
          Guía de Tailwind
        </h3>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Pasa el ratón por cualquier parte de la tarjeta.</p>
        <span className="mt-4 inline-flex items-center gap-1 font-semibold text-violet-700 dark:text-violet-300">
          Leer más
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </span>
      </a>
    </section>
  )
}
