// Traductor humano: cada linea lleva en un comentario el CSS aproximado que genera

export default function Traductor() {
  return (
    <section className="space-y-6">
      {/*
        mx-auto max-w-md rounded-2xl bg-white p-6 shadow-lg
        margin-inline: auto;            (centrado horizontal)
        max-width: 28rem;               (--container-md = 448px)
        border-radius: 1rem;
        background-color: #fff;
        padding: 1.5rem;
        box-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);
      */}
      <div className="mx-auto max-w-md rounded-2xl bg-white p-6 text-slate-900 shadow-lg">Caja centrada</div>

      {/*
        text-sm font-medium uppercase tracking-wide text-gray-500
        font-size: .875rem; line-height: 1.25rem;
        font-weight: 500;
        text-transform: uppercase;
        letter-spacing: .025em;
        color: gray-500 (oklch(55.1% .027 264.4), un gris medio)
      */}
      <p className="text-sm font-medium tracking-wide text-gray-500 uppercase dark:text-gray-400">Etiqueta pequeña</p>

      {/*
        flex flex-col gap-2 md:flex-row md:items-center
        display: flex; flex-direction: column; gap: .5rem;
        @media (min-width: 48rem) { flex-direction: row; align-items: center; }
      */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center">
        <span className="rounded bg-violet-200 p-2 text-violet-900">Uno</span>
        <span className="rounded bg-violet-200 p-2 text-violet-900">Dos</span>
      </div>

      {/*
        size-16 rounded-full object-cover ring-2 ring-emerald-400
        width: 4rem; height: 4rem;
        border-radius: 3.4e38px (un radio enorme: circulo);
        object-fit: cover;
        box-shadow: 0 0 0 2px emerald-400   (el ring es una sombra sin desenfoque)
      */}
      <img
        src="https://picsum.photos/seed/avatar/128"
        alt="Avatar de ejemplo"
        className="size-16 rounded-full object-cover ring-2 ring-emerald-400"
      />

      {/*
        text-blue-600/75 underline hover:text-blue-800
        color: color-mix(in oklab, blue-600 75%, transparent);   (opacidad 75 %)
        text-decoration-line: underline;
        &:hover { color: blue-800; }   (en v4 solo si el dispositivo admite hover)
      */}
      <a
        href="#"
        className="text-blue-600/75 underline hover:text-blue-800 dark:text-blue-300 dark:hover:text-blue-200"
      >
        Un enlace
      </a>
    </section>
  )
}
