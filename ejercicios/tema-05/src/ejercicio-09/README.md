# Ejercicio 9 · Auditoría visual

Pasa tu tarjeta del ejercicio 3 (o tu landing de la misión) por la calculadora de contraste de la sección 12, en modo claro y oscuro, y corrige los tonos que suspendan AA. Después: `focus-visible:ring-2` en todo lo interactivo, la animación condicionada con `motion-safe:` y un `aria-label` o `sr-only` en cada botón de icono.

## Contraste (fórmula WCAG de la sección 12)

Ratios calculados con la fórmula de luminancia relativa sobre los colores reales de la paleta de Tailwind v4 (oklch convertido a sRGB). AA pide 4,5:1 en texto normal y 3:1 en texto grande o componentes.

### Modo claro (fondo `white`, etiqueta sobre `sky-50`)

| Elemento | Antes | Ratio | Después | Ratio |
|---|---|---|---|---|
| Título | `gray-900` | 17,75 ✅ | (igual) | 17,75 |
| Descripción | `text-gray-400` | 2,60 ❌ | `text-gray-600` | 7,56 ✅ |
| Precio | `text-amber-500` | 2,15 ❌ | `text-amber-700` | 5,05 ✅ |
| Etiqueta «Nuevo» | `text-sky-400` sobre `bg-sky-50` | 2,05 ❌ | `text-sky-700` | 5,49 ✅ |
| Enlace | `text-blue-600` | 5,26 ✅ | (igual) | 5,26 |
| Anillo de foco | `ring-blue-600` | 5,26 ✅ (≥ 3) | (igual) | 5,26 |

### Modo oscuro (fondo `gray-900`, etiqueta sobre `sky-950`)

| Elemento | Antes | Ratio | Después | Ratio |
|---|---|---|---|---|
| Título | `dark:text-gray-100` | 16,13 ✅ | (igual) | 16,13 |
| Descripción | `dark:text-gray-500` | 3,67 ❌ | `dark:text-gray-300` | 12,06 ✅ |
| Precio | `dark:text-amber-700` (se arrastraba el tono claro) | 3,51 ❌ | `dark:text-amber-400` | 10,33 ✅ |
| Etiqueta «Nuevo» | `dark:text-sky-400` sobre `dark:bg-sky-950` | 6,37 ✅ | `dark:text-sky-300` | 8,34 ✅ |
| Enlace | `dark:text-blue-700` | 2,60 ❌ | `dark:text-blue-300` | 9,80 ✅ |
| Anillo de foco | `dark:ring-blue-400` | 6,73 ✅ | (igual) | 6,73 |

Lección: un tono que aprueba en claro puede suspender en oscuro (y al revés); cada par `dark:` cambia los dos colores del ratio.

## Resto de la auditoría

- **Foco**: botones, enlaces y botones de icono llevan `focus-visible:ring-2` (con `outline-hidden` solo porque se pone otro indicador). Recorrido con Tab: siempre se ve dónde está el foco.
- **Movimiento**: la etiqueta usa `motion-safe:animate-pulse` y la tarjeta `motion-safe:hover:-translate-y-1`; con «reducir movimiento» activado en el sistema, ambas se quedan quietas.
- **Botones de icono**: ♥ con `aria-label="Añadir a favoritos"` y 🛒 con `<span className="sr-only">Añadir al carrito</span>` (el emoji lleva `aria-hidden`). Ambos son `size-11` (44 px) con `gap-2` entre ellos.
