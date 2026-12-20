# Actividad A2 · Prompt battle: la misma card, tres prompts

U5 · 50 min · individual con puesta en común · prepara la misión M5. Autor: Alfredo Muñoz Ortiz.

La misma tarjeta de producto, pedida tres veces con prompts cada vez mejores. Hay que puntuar cada versión con la rúbrica de M5, encontrar su deuda, decidir cuál pasaría una code review y escribir un prompt 4 que arregle lo que aún falla en la 3.

```bash
npm install
npm run dev   # las cuatro cards en paralelo, con un botón para cambiar a tema oscuro
```

## Cómo se generaron

- Una conversación nueva por prompt, sin contexto previo, con el texto literal de la diapositiva. Modelo: Claude Sonnet.
- Las respuestas están sin retocar en [`respuestas/`](respuestas) (la 1 y la 2 son HTML con el CDN) y en `src/versions/Card3.jsx` y `Card4.jsx`.
- `Card1.jsx` y `Card2.jsx` son el mismo marcado pasado a JSX de forma mecánica para verlas en el mismo proyecto; no cambia ninguna clase.
- El `@theme` de `src/index.css` define los tokens que nombran los prompts 3 y 4: `brand-*`, `ink-*`, `--radius-card` y `--radius-control`. Lo he escrito yo.
- Los contrastes de la tabla los he calculado con la fórmula de WCAG a partir de los hex de cada color. El mínimo AA para texto normal es 4,5:1.

## Tabla 3 × 5 (rúbrica de M5, nota de 0 a 10)

| | Responsive | Sistema de diseño | Layout (flex/grid) | Modo oscuro | Dirección visual |
|---|---|---|---|---|---|
| **Prompt 1** | **4** · `w-full max-w-sm` y nada más: ningún breakpoint y la imagen con altura fija `h-48`, que en un móvil ancho queda chata | **1** · Ni un token: `indigo-*`, `slate-*` y `fuchsia-*` sueltos, `rounded-3xl` en la card y `rounded-xl` en el botón sin relación entre ellos | **5** · Flex bien usado en el pie, pero el degradado y la etiqueta van con `absolute inset-0` / `absolute left-4 top-4`, el «hack de posicionamiento» que penaliza la rúbrica | **2** · Solo existe en oscuro, sin ninguna variante `dark:`. La fecha `text-slate-500` sobre `bg-slate-900` da 3,75:1 y suspende AA | **7** · Es la que tiene más personalidad (hover que la levanta, zoom en la imagen, degradado), pero no es una tarjeta de producto: no tiene precio y se inventa un curso de pentesting firmado por «Alfredo» |
| **Prompt 2** | **7** · Cumple lo pedido: `w-full` en móvil y `md:max-w-xs` (20rem) en escritorio. Pierde por la imagen con `h-48` fija y porque el responsive depende de las clases del `<body>` (`p-0 md:p-6`), que no viajan con la card | **1** · `indigo-600/700` y `gray-*` a mano, sin `@theme`. Además usa el CDN, que en M5 no cuenta (Tailwind tiene que estar en el `package.json`) | **7** · `flex flex-col gap-3` correcto y orden lógico. El centrado de la página lo hace el `<body>`, no la card | **0** · No hay modo oscuro | **3** · Plantilla genérica: la tarjeta que sale en cualquier tutorial |
| **Prompt 3** | **7** · Mobile-first (`w-full`, `p-4 sm:p-6`, `aspect-video`), pero el ancho máximo `max-w-sm` va igual en móvil que en escritorio y nadie decidió cuánto debe medir | **5** · Usa `brand-*` y `rounded-card`, pero todos los neutros son `gray-*` y `white`, fuera del sistema, y gasta `rounded-card` también en el botón | **8** · Flex en columna y una fila precio-botón con `justify-between`. Sin posicionamiento absoluto | **7** · `dark:` en todos los fondos y textos y contrastes correctos (botón 5,15 y 6,87; precio 9,79), pero `shadow-md` no se ve en oscuro y la card se funde con el fondo | **4** · Correcta pero neutra: sin rasgo propio |

Medias: prompt 1 → 3,8 · prompt 2 → 3,6 · prompt 3 → 6,2.

## Deuda de cada versión (con el fragmento que la delata)

**Prompt 1**
- Sopa de clases sin orden: `group w-full max-w-sm overflow-hidden rounded-3xl bg-slate-900 ring-1 ring-white/10 shadow-xl shadow-black/40 transition duration-300 hover:-translate-y-1 hover:shadow-indigo-500/20 hover:ring-indigo-400/40`: trece utilidades en una línea, con layout, color, sombra y animación mezclados.
- Colores fuera de todo sistema: `from-indigo-400 to-fuchsia-500`, `bg-indigo-500/90`, `text-slate-300`, `bg-white/5`.
- Contraste roto: `text-xs text-slate-500` sobre `bg-slate-900` = 3,75:1, por debajo de 4,5. El botón `text-white` sobre `bg-indigo-500` se queda en 4,47:1, justo por debajo.
- Hacks de posicionamiento: `absolute inset-0 bg-gradient-to-t ...` y `absolute left-4 top-4`.
- Accesibilidad: `<button>` sin `type`; animaciones (`hover:-translate-y-1`, `group-hover:scale-110`) sin `motion-reduce:`.
- Contenido inventado en lugar de un componente: sin props, con el texto y la imagen de Unsplash dentro del marcado.

**Prompt 2**
- Tailwind por CDN: `<script src="https://cdn.tailwindcss.com">`, que además es v3, no la v4 de la unidad.
- Foco con `focus:` en vez de `focus-visible:`: `focus:outline-none focus:ring-2 ...` pinta el anillo también al hacer clic con el ratón.
- Altura fija: `w-full h-48 object-cover`, en lugar de una proporción (`aspect-video`).
- Colores fuera del sistema: `text-indigo-600`, `bg-indigo-600 hover:bg-indigo-700`, `text-gray-900`.
- Sin modo oscuro: ningún `dark:`.

**Prompt 3**
- Neutros fuera del sistema: `bg-white text-gray-900 ... dark:bg-gray-900 dark:text-gray-100`, `text-gray-600 dark:text-gray-300`.
- Color repetido: el `<article>` ya pone `text-gray-900 dark:text-gray-100` y el `<h3>` lo vuelve a poner (`text-gray-900 dark:text-white`).
- Token de radio usado fuera de sitio: `rounded-card` en el `<button>`.
- Separación perdida en oscuro: `shadow-md` sin `dark:` (una sombra negra no se ve sobre un fondo casi negro).
- Accesibilidad: con varias cards, el lector de pantalla oye «Añadir, Añadir, Añadir» sin saber de qué producto es cada botón.
- API frágil: `price` llega ya como texto, así que cada página lo formatea a su manera; el `<h3>` es fijo aunque la card vaya dentro de otro nivel de encabezado; la imagen no lleva `width`/`height`.

## Veredicto: ¿cuál pasaría la code review?

Solo la 3, y con cambios pedidos. La 1 no es lo que se pidió (no tiene precio) y no tiene ningún sistema detrás. La 2 hace lo que se pidió, pero con CDN, sin tokens y sin modo oscuro: habría que reescribirla entera. La 3 ya respeta las restricciones que se le dieron; la deuda que tiene es la que el prompt no nombraba (neutros, radios, sombra en oscuro, accesibilidad del botón). Eso confirma la idea de la actividad: la IA cumple lo que se le dice y nada más. Cada adjetivo vago (`bonita`) se convierte en decisiones arbitrarias, y cada restricción concreta en una línea de código correcta.

## Prompt 4 (el que corrige la 3)

Lo mandé como segundo mensaje de la misma conversación que el prompt 3:

> Corrige ese componente con estas restricciones concretas (mantén todas las del mensaje anterior):
> 1. Neutros solo de tokens: el @theme define la escala --color-ink-50 … --color-ink-950 (utilidades bg-ink-\*, text-ink-\*, border-ink-\*). Prohibido gray-\*, slate-\*, white y black.
> 2. --radius-card (rounded-card) solo en el `<article>`. El botón usa el token --radius-control (rounded-control).
> 3. El color de texto base se define una vez en el `<article>`; los hijos solo ponen color si es distinto del base.
> 4. Separación visible en los dos temas: shadow-md en claro; en oscuro, sin sombra (dark:shadow-none) y con borde border-ink-800.
> 5. Contraste AA (4.5:1) en el botón en ambos temas: bg-brand-700 con text-ink-50 en claro; dark:bg-brand-300 con dark:text-ink-950 en oscuro. El hover oscurece en claro (brand-800) y aclara en oscuro (brand-200).
> 6. El botón incluye el título en su nombre accesible: aria-label con «Añadir {title} al carrito».
> 7. price llega como number y se formatea con Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).
> 8. La imagen lleva width y height (props, por defecto 640 y 360) para que no salte el layout.
> 9. El nivel del encabezado se elige por prop (headingLevel, 'h3' por defecto).
> 10. Ancho: w-full en móvil y sm:max-w-xs desde sm.
> Devuelve solo el componente.

No lleva ni un adjetivo: todo son tokens, variantes, prohibiciones o comportamientos que se pueden comprobar.

### ¿Mejoró de verdad? (`src/versions/Card4.jsx`)

| Restricción | Cumple | Cómo lo he comprobado |
|---|---|---|
| 1 · Neutros de `ink-*` | Sí | `grep -E "gray-\|slate-\|white\|black" Card4.jsx` no devuelve nada |
| 2 · Radios | Sí | `rounded-card` solo en el `<article>` y `rounded-control` en el botón |
| 3 · Color base una vez | Sí | El `<Heading>` ya no pone color; solo la descripción y el precio, que son distintos |
| 4 · Separación en oscuro | Sí | `shadow-md ... dark:border-ink-800 dark:shadow-none`. Añade `border border-transparent` en claro para que la card no cambie de tamaño al pasar a oscuro, cosa que no le pedí y está bien pensada |
| 5 · Contraste del botón | Sí | 6,22:1 en claro y 10,39:1 en oscuro. Descripción 7,91 / 8,61 y precio 6,22 / 9,35 |
| 6 · Nombre accesible | Sí | `aria-label={\`Añadir ${title} al carrito\`}`. Empieza por el texto visible «Añadir», así que también cumple que el nombre accesible contenga la etiqueta visible (WCAG 2.5.3) |
| 7 · Precio | Sí | `Intl.NumberFormat('es-ES', ...)`: 59.99 → «59,99 €» |
| 8 · Tamaño de la imagen | Sí | `width={width} height={height}` con 640 y 360 por defecto |
| 9 · Encabezado | Sí | `const Heading = headingLevel` |
| 10 · Ancho | Sí | `w-full ... sm:max-w-xs` |

Las restricciones de antes (sin `[...]`, sin `style=`, `focus-visible:`, `aspect-video`, `line-clamp-2`) siguen en su sitio. `npm run build` compila sin avisos.

Lo que no mejora: la dirección visual sigue en un 4. El prompt 4 solo corregía deuda técnica, y la personalidad no se consigue con restricciones de este tipo: es trabajo de diseño propio (paleta, tipografía, una decisión visual reconocible), que en M5 vale 10 puntos. Nota de la 4 con la misma rúbrica: 9 · 9 · 8 · 9 · 4 (media 7,8).

## Conclusión

Del prompt 1 al 3 se pasa de «usar IA» a «saber usar IA». El prompt 4 solo se puede escribir después de leer la 3 con criterio: para saber que `shadow-md` no se ve en oscuro, que `rounded-card` no pinta nada en un botón o que tres «Añadir» iguales no dicen nada a un lector de pantalla, hay que saber Tailwind y accesibilidad. La herramienta amplifica el criterio, no lo sustituye.
