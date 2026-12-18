// los datos viven en un array y las tarjetas se generan con .map()
const ITEMS = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  title: `Tarjeta ${i + 1}`,
  text: 'Una columna en móvil, dos en tablet y cuatro en escritorio.',
}))

export default function Ejercicio05() {
  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {ITEMS.map((item) => (
        <article key={item.id} className="rounded-xl bg-white p-5 shadow dark:bg-slate-950">
          <h3 className="text-lg font-bold">{item.title}</h3>
          <p className="mt-2 text-slate-600 dark:text-slate-300">{item.text}</p>
        </article>
      ))}
    </section>
  )
}
