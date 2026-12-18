# Reto jefe · «PulseBoard» 📊 (nivel 3)

Clona la anatomía de un dashboard tipo Vercel, Stripe o Google Analytics, de forma aproximada, solo con Tailwind v4.

**Anatomía obligatoria:** sidebar fija a la izquierda (oculta en móvil, visible desde `lg:`: logo, 5 enlaces con icono, activo resaltado); topbar `sticky top-0` (título, buscador decorativo, avatar redondo); 4 tarjetas de métricas con variación verde/roja según signo; gráfico simulado de barras con `flex items-end gap-2` que cambian de tono al pasar el ratón; tabla de 5 transacciones con cabecera apagada, `divide-y` y badge de estado; modo oscuro completo con botón en la topbar; en móvil todo en una columna.

**Reglas:** cero CSS propio más allá de `@import`, `@custom-variant` y `@theme` (con ≥ 3 tokens propios: `--color-pulse`, `--color-pulse-soft`, `--color-pulse-dark`, `--spacing-sidebar`); componentes React para todo lo que se repite (se reutilizan `Boton`, `Badge` y `cn()` de Aurora UI); datos en arrays con `.map()`.

## Rúbrica de autoevaluación

| Criterio           | Nivel | Justificación                                                                                                                                                                                                  |
| ------------------ | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Layout general     | 🥇    | Sidebar `sticky` + contenido con `min-w-0 flex-1`; rejilla 1 → 2 → 4; la tabla oculta la columna Fecha en móvil y su scroll, si hace falta, es interno (sin scroll horizontal de página a 375, 768 y 1440 px). |
| Métricas y tabla   | 🥇    | Todo desde arrays; variación con signo, flecha y color; `divide-y`; badges de estado con variantes y `tabular-nums` en importes y fechas.                                                                      |
| Interactividad     | 🥇    | `group-hover` en barras (color y valor), hover en filas y navegación, `focus-visible:ring-2` en todo y `aria-current` en el enlace activo.                                                                     |
| Modo oscuro        | 🥈    | Todos los bloques tienen par `dark:`, con bordes y tonos de barra afinados; las sombras se sustituyen por bordes.                                                                                              |
| Calidad del código | 🥇    | Componentes reutilizables, `cn()` en los que reciben props, tokens en `@theme`, ningún valor arbitrario, formateado con `prettier-plugin-tailwindcss`.                                                         |

Logro «Jefe final»: 🥇 en al menos 3 filas (4 de 5 autoevaluadas, a falta de que Alfredo lo confirme en pantalla).

Accesibilidad: buscador con `<label className="sr-only">`, botón de tema con `aria-label`, emojis decorativos con `aria-hidden`.
