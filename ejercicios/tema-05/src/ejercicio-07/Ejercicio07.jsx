// usa los tokens declarados en @theme (src/index.css)
export default function Ejercicio07() {
  return (
    <section className="rounded-xl bg-marca p-8 text-white">
      {/* font-display viene de --font-display; 3xl:text-6xl solo aplica desde 1920 px */}
      <h2 className="font-display text-3xl font-bold 3xl:text-6xl">Mis tokens de @theme</h2>
      <p className="mt-3 text-marca-claro">
        Color de marca, fuente display y un breakpoint 3xl propio (1920 px). Ensancha la ventana para ver el título crecer.
      </p>
      {/* como son variables CSS nativas, tambien se pueden leer fuera de Tailwind */}
      <p className="mt-3 text-sm" style={{ color: 'var(--color-marca-claro)' }}>
        Esta línea lee var(--color-marca-claro) con CSS normal.
      </p>
    </section>
  )
}
