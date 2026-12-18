// Comprobacion de la instalacion: el fondo bg-slate-100 esta en el <body> (index.html)
// y el titulo lleva text-3xl font-bold text-center
export default function Ejercicio01() {
  return (
    <section>
      <h2 className="text-center text-3xl font-bold">¡Tailwind v4 funciona!</h2>
      <p className="mt-4 text-center text-slate-600 dark:text-slate-300">
        Sin tailwind.config.js: solo @import &quot;tailwindcss&quot; en index.css y el plugin en vite.config.js.
      </p>
    </section>
  )
}
