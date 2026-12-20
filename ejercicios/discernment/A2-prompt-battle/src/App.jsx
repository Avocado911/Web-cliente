import { useState } from 'react'
import Card1 from './versions/Card1.jsx'
import Card2 from './versions/Card2.jsx'
import Card3 from './versions/Card3.jsx'
import Card4 from './versions/Card4.jsx'

// mismo producto para la 3 y la 4, que reciben props (la 1 y la 2 traen su contenido escrito a mano)
const product = {
  image: 'https://picsum.photos/seed/auriculares/640/360',
  alt: 'Auriculares inalambricos negros sobre una mesa',
  title: 'Auriculares Pro X',
  description:
    'Sonido nitido, cancelacion activa de ruido, 30 horas de bateria y carga rapida por USB-C. Plegables y con estuche rigido para llevarlos a todas partes.',
}

const versions = [
  { id: 1, label: 'Prompt 1 · el vago', card: <Card1 /> },
  { id: 2, label: 'Prompt 2 · el estructurado', card: <Card2 /> },
  { id: 3, label: 'Prompt 3 · el de sistema', card: <Card3 {...product} price="59,99 €" onAdd={() => {}} /> },
  // la 4 pide price como number y lo formatea ella
  { id: 4, label: 'Prompt 4 · el mio', card: <Card4 {...product} price={59.99} onAdd={() => {}} /> },
]

export default function App() {
  const [dark, setDark] = useState(false)

  // la clase dark va en el contenedor: la variante dark: mira .dark en cualquier antepasado
  return (
    <div className={dark ? 'dark' : ''}>
      <main className="min-h-screen bg-ink-100 p-4 text-ink-900 sm:p-8 dark:bg-ink-950 dark:text-ink-100">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-bold">A2 · Prompt battle</h1>
          <button
            type="button"
            onClick={() => setDark(!dark)}
            className="rounded-control bg-brand-700 px-4 py-2 text-sm font-medium text-ink-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 dark:bg-brand-300 dark:text-ink-950"
          >
            {dark ? 'Tema claro' : 'Tema oscuro'}
          </button>
        </header>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {versions.map((v) => (
            <section key={v.id} className="flex flex-col gap-3">
              <h2 className="font-semibold">{v.label}</h2>
              {v.card}
            </section>
          ))}
        </div>
      </main>
    </div>
  )
}
