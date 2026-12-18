# Misión 2 · La galería de «DevFolio» 🖼️ (nivel 2)

**Objetivo:** rejilla de tarjetas de proyecto con microinteracciones elegantes: al pasar el ratón «pasan cosas», sin festival de parpadeos.
**Practicas:** `group` / `group-hover`, `transition`, `duration-*`, `scale`/`translate`, `overflow-hidden`, `object-cover`, `.map()`.

Fases: datos (array `PROJECTS` con título, descripción, imagen y etiquetas, con `.map()` y `key`); tarjeta base (`h-48 w-full object-cover`, badges `rounded-full text-xs`); rejilla 1 → 2 (`sm:`) → 3 (`lg:`); `group` (zoom `group-hover:scale-105` con `overflow-hidden`, título en color de acento, flecha `group-hover:translate-x-1`, todo con `transition duration-300`); foco (la tarjeta es un enlace con `focus-visible:ring-2`).

## Criterios

- [x] Tarjetas generadas desde el array con `.map()` y `key`.
- [x] La rejilla cambia 1 → 2 → 3 columnas.
- [x] El zoom no desborda (el contenedor de la imagen y la tarjeta llevan `overflow-hidden`).
- [x] Todas las reacciones dependen del `group`, sin `hover:` sueltos en los hijos.
- [x] Transiciones suaves (`duration-300`).
- [x] Se navega con teclado y el foco es visible.

## Retos hechos

- Degradado sobre la imagen solo en hover (`opacity-0 group-hover:opacity-100`).
- Filtro de etiquetas con `useState` (lista derivada en el render).
