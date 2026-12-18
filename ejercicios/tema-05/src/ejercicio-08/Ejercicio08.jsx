import { useState } from 'react'

export default function Ejercicio08() {
  // se lee la clase real de <html> para que el boton este sincronizado
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  function toggleTheme() {
    // alterna la clase dark en <html>; @custom-variant dark hace el resto
    document.documentElement.classList.toggle('dark')
    setDark(document.documentElement.classList.contains('dark'))
  }

  return (
    <section>
      <button
        onClick={toggleTheme}
        className="rounded-lg bg-violet-700 px-4 py-2 font-semibold text-white hover:bg-violet-800 focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 focus-visible:outline-hidden dark:bg-violet-300 dark:text-gray-900 dark:hover:bg-violet-200"
      >
        {dark ? 'Cambiar a claro' : 'Cambiar a oscuro'}
      </button>
      <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
        <h2 className="text-xl font-bold">Sección adaptable</h2>
        <p className="mt-2">Cada color lleva su pareja: bg-white / dark:bg-gray-900 y text-gray-900 / dark:text-gray-100.</p>
      </div>
    </section>
  )
}
