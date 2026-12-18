# Ejercicios propuestos · Tema 5 (Tailwind CSS v4)

Un solo proyecto de Vite con React y Tailwind v4 (`@tailwindcss/vite`, sin `tailwind.config.js`). Cada ejercicio en `src/ejercicio-NN/` con su enunciado en el README; `App.jsx` deja elegir cuál se ve.

```bash
npm install
npm run dev
npm run build
npm run lint
```

Configuración en `src/index.css`: `@import "tailwindcss"`, `@custom-variant dark` (modo oscuro por clase) y el `@theme` del ejercicio 7.

1. **Instalación.** Proyecto React con Vite y Tailwind v4 con `@tailwindcss/vite`; `bg-slate-100` en el `<body>` y un título `text-3xl font-bold text-center`. Comprobar que no existe `tailwind.config.js`.
2. **Botones por estado.** Botón con `hover:`, `focus:ring`, `active:scale-95` y `disabled:` (atenuado y sin cursor).
3. **Tarjeta de producto.** Imagen, título, descripción y precio con `rounded-xl`, `shadow-md`, `overflow-hidden`, `object-cover` y `hover:shadow-2xl` con `transition`.
4. **Navbar responsiva.** Flexbox con logo a la izquierda y enlaces a la derecha (`justify-between`); enlaces `hidden` en móvil y `md:flex`.
5. **Grid de tarjetas.** 1 columna en móvil, 2 en `md:` y 4 en `lg:`, con `gap-6` y `.map()` sobre un array.
6. **Efecto group.** Tarjeta enlazada: al pasar el ratón por toda ella cambia el título y la flecha se mueve (`group-hover:translate-x-1`).
7. **Personalización con `@theme`.** Color de marca, `--font-display` y `--breakpoint-3xl`, usados con `bg-marca`, `font-display` y `3xl:text-6xl`.
8. **Modo oscuro.** Botón que alterna `dark` en `<html>` y pares `bg-white dark:bg-gray-900` / `text-gray-900 dark:text-gray-100`.
9. **Auditoría visual.** Contraste AA de la tarjeta del 3 en claro y oscuro (con los ratios en su README), `focus-visible:ring-2`, `motion-safe:` y `aria-label` / `sr-only` en botones de icono.
10. **Botón reutilizable con clsx + tailwind-merge.** `<Boton variante="primario|secundario|peligro" className>` con helper `cn()`.
11. **(Reto) Mini dashboard.** Cabecera `sticky top-0`, rejilla de estadísticas responsiva, modo oscuro y componentes reutilizables; formateado con `prettier-plugin-tailwindcss` (`.prettierrc`, `npm run format`).
