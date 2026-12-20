// respuesta al prompt 1 pasada a JSX de forma mecanica: class -> className y etiquetas cerradas; las clases no cambian
export default function Card() {
  return (
    <article className="group w-full max-w-sm overflow-hidden rounded-3xl bg-slate-900 ring-1 ring-white/10 shadow-xl shadow-black/40 transition duration-300 hover:-translate-y-1 hover:shadow-indigo-500/20 hover:ring-indigo-400/40">
    
        {/* Imagen */}
        <div className="relative h-48 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
            alt="Placa de circuitos"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent"></div>
          <span className="absolute left-4 top-4 rounded-full bg-indigo-500/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
            Ciberseguridad
          </span>
        </div>
    
        {/* Contenido */}
        <div className="space-y-4 p-6">
          <div>
            <h2 className="text-xl font-bold text-white">Introducción al pentesting</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Aprende a encontrar y explotar vulnerabilidades de forma ética, paso a paso y con práctica real.
            </p>
          </div>
    
          {/* Etiquetas */}
          <div className="flex flex-wrap gap-2">
            <span className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-300">Redes</span>
            <span className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-300">Web</span>
            <span className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-300">Linux</span>
          </div>
    
          {/* Pie */}
          <div className="flex items-center justify-between border-t border-white/10 pt-4">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-indigo-400 to-fuchsia-500"></div>
              <div className="leading-tight">
                <p className="text-sm font-medium text-white">Alfredo</p>
                <p className="text-xs text-slate-500">20 dic 2026</p>
              </div>
            </div>
            <button className="rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 active:scale-95">
              Ver más
            </button>
          </div>
        </div>
      </article>
  )
}
