# Ejercicio 7 · Personalización con @theme

Define en `@theme` un color de marca, una fuente `--font-display` y un breakpoint `--breakpoint-3xl`. Úsalos en un componente con `bg-marca`, `font-display` y `3xl:text-6xl`.

El bloque está en `src/index.css`:

```css
@theme {
  --color-marca: #6d28d9;
  --color-marca-claro: #a78bfa;
  --font-display: "Poppins", ui-sans-serif, system-ui, sans-serif;
  --breakpoint-3xl: 1920px;
}
```

La fuente Poppins no se descarga (no hay ficheros externos): si no está instalada cae a `sans-serif`. El texto `text-marca-claro` sobre `bg-marca` es decoración; el contraste de los tokens se revisa en el ejercicio 9.
