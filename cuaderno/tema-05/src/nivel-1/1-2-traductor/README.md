# 1.2 · Traductor humano de Tailwind (nivel 1, sin IA)

Sin documentación ni navegador, escribe en un comentario el CSS aproximado que genera cada línea. Después compruébalo con IntelliSense o las DevTools.

```jsx
<div className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-lg" />
<p className="text-sm font-medium uppercase tracking-wide text-gray-500" />
<div className="flex flex-col gap-2 md:flex-row md:items-center" />
<img className="size-16 rounded-full object-cover ring-2 ring-emerald-400" />
<a className="text-blue-600/75 underline hover:text-blue-800" />
```

Reto de nota: explica por qué `md:flex-row` no anula el `gap-2` pero sí el `flex-col`.

## Solución

Los cinco elementos y su CSS aproximado están como comentarios en `Traductor.jsx`.

**Reto de nota.** `flex-col` y `md:flex-row` fijan la **misma propiedad** (`flex-direction`): a partir de 768 px la regla del media query sustituye a la base. `gap-2` fija `gap`, una propiedad distinta que `md:flex-row` no toca, así que sigue aplicándose en todos los anchos. Una variante solo anula a las utilidades que escriben la misma propiedad.
