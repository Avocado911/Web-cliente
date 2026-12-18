# Misión 1 · La landing de «Lumen» 💡 (nivel 2)

**Objetivo:** landing completa (hero, features, precios) responsive y con modo oscuro, para una app de hábitos de estudio.
**Practicas:** Flexbox/Grid, tipografía, `md:`/`lg:`, `dark:`, `@custom-variant`.

Fases: 1) tema oscuro por clase en `<html>` (`@custom-variant` en `src/index.css`); 2) hero `min-h-screen`, titular `text-4xl md:text-6xl`, dos botones (apilados en móvil, en fila desde `sm:`); 3) rejilla de 3 features, 1 columna en móvil y 3 desde `lg:`, misma altura, `gap-*`; 4) plan Pro destacado (`lg:scale-105`, borde de color, etiqueta «Recomendado»); 5) botón de tema fijo arriba a la derecha y pares `dark:` en toda la página.

## Criterios de aceptación

- [x] 375, 768 y 1280 px sin scroll horizontal (contenedor `overflow-x-clip`, anchos con `max-w-*`/`w-full`; el `scale-105` solo aplica desde `lg:`).
- [x] Hero centrado con Flexbox; botones en columna en móvil y fila desde `sm:`.
- [x] Features con `grid` y `gap-6`, una columna en móvil.
- [x] Plan Pro destacado sin CSS propio.
- [x] Todos los colores con su par `dark:` y botón de tema funcional (`aria-label`).
- [x] Ningún valor arbitrario `[...]` en la página.

## Retos extra hechos

- Tema guardado en `localStorage` y restaurado al cargar (`src/theme.js`).
- Titular con degradado `bg-linear-to-r from-… to-… bg-clip-text text-transparent`.

Accesibilidad: foco visible en todos los enlaces y botones, texto con tonos 600+ en claro y 300+ en oscuro.
