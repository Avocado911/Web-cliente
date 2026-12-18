# Ejercicio 1 · Instalación

Crea un proyecto React con Vite, instala Tailwind v4 con `@tailwindcss/vite` y verifica que funciona: aplica `bg-slate-100` al `<body>` y un título `text-3xl font-bold text-center`. Comprueba que no existe `tailwind.config.js`.

## Comprobado

- `npm install tailwindcss @tailwindcss/vite` y el plugin `tailwindcss()` en `vite.config.js`.
- `src/index.css` empieza con `@import "tailwindcss";` (no hay `@tailwind base/components/utilities`).
- `bg-slate-100` está en el `<body>` de `index.html` (con su pareja `dark:bg-slate-900`).
- El título de `Ejercicio01.jsx` lleva `text-3xl font-bold text-center`.
- `ls tailwind.config.js` → no existe; toda la configuración vive en el CSS.
