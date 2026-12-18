# Ejercicio 8 · Modo oscuro

Añade un botón que alterne la clase `dark` en `<html>` y estiliza una sección con pares de utilidades `bg-white dark:bg-gray-900` y `text-gray-900 dark:text-gray-100`.

En `src/index.css`: `@custom-variant dark (&:where(.dark, .dark *));` hace que `dark:` dependa de la clase y no de `prefers-color-scheme`. El botón hace `document.documentElement.classList.toggle('dark')`. El tema afecta a toda la app (también al selector de ejercicios).
