// Tarjeta del ejercicio 3 despues de la auditoria de contraste (ver README)
export default function Ejercicio09() {
  return (
    <section className="flex justify-center">
      <article className="w-full max-w-sm overflow-hidden rounded-xl bg-white shadow-md transition motion-safe:hover:-translate-y-1 hover:shadow-2xl dark:bg-gray-900">
        <img
          src="https://picsum.photos/seed/nimbus/600/400"
          alt="Auriculares sobre una mesa"
          className="h-48 w-full object-cover"
        />
        <div className="p-5">
          {/* etiqueta con animacion condicionada: se calma si el sistema pide reducir movimiento */}
          <span className="inline-block rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 motion-safe:animate-pulse dark:bg-sky-950 dark:text-sky-300">
            Nuevo
          </span>
          <h3 className="mt-3 text-xl font-bold text-gray-900 dark:text-gray-100">Auriculares Nimbus</h3>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Cancelación de ruido, 30 horas de batería y un sonido que se nota desde la primera canción.
          </p>
          <p className="mt-4 text-2xl font-bold text-amber-700 dark:text-amber-400">89,90 €</p>
          <div className="mt-4 flex items-center gap-2">
            <a
              href="#"
              className="rounded-lg px-3 py-2 font-semibold text-blue-600 underline hover:text-blue-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-hidden dark:text-blue-300 dark:hover:text-blue-200 dark:focus-visible:ring-blue-400"
            >
              Ver detalle
            </a>
            {/* boton de icono 1: nombre accesible con aria-label */}
            <button
              aria-label="Añadir a favoritos"
              className="size-11 rounded-full text-xl hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-hidden motion-safe:transition motion-safe:active:scale-90 dark:hover:bg-gray-800 dark:focus-visible:ring-blue-400"
            >
              ♥
            </button>
            {/* boton de icono 2: nombre accesible con sr-only */}
            <button className="size-11 rounded-full text-xl hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-hidden dark:hover:bg-gray-800 dark:focus-visible:ring-blue-400">
              <span aria-hidden="true">🛒</span>
              <span className="sr-only">Añadir al carrito</span>
            </button>
          </div>
        </div>
      </article>
    </section>
  )
}
