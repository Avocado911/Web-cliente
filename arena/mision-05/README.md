# M5 · Pixel Perfect — Landing de Akkorde-on

**Alfredo Muñoz Ortiz** · Web Development I, the Client · U-tad 2026-27

Landing page de **Akkorde-on**, el proyecto de mi equipo en Proyectos III: una app para encontrar conciertos en Madrid y comprar entradas a precio justo (1 € de gastos), sin reventa y con un QR único por entrada. Está hecha con **Tailwind CSS v4** y configurada solo desde CSS, sin `tailwind.config.js`.

## Cómo arrancarlo

```bash
npm install
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # build de producción en dist/
npm run preview   # sirve el build
```

## Estructura

```
index.html          maquetación de todas las secciones
src/style.css       @import "tailwindcss", @theme (tokens y animaciones), @custom-variant dark, @utility
src/main.js         punto de entrada: importa el CSS y arranca cada módulo
src/menu.js         menú móvil (aria-expanded)
src/theme.js        botón de modo claro/oscuro, guardado en localStorage
src/concerts.js     datos del cartel, tarjetas y filtros por género
src/ticket.js       QR decorativo de la entrada del hero
src/waitlist.js     formulario de la lista de espera (validación nativa)
src/reveal.js       animación de entrada al hacer scroll (IntersectionObserver)
src/counter.js      contador del precio inflado
```

## Decisiones

- **Sistema de diseño en `@theme`**: la paleta sale de la marca (lima ácido `acid` sobre negro de sala `ink`), más `acid-deep` para texto sobre fondo claro (el lima no da contraste ahí) y `hot` para lo negativo (reventa, precios inflados). Tengo dos radios propios (`card` y `chip`), una sombra con brillo lima (`shadow-glow`), un breakpoint extra `xs` (26rem) para móviles anchos y dos fuentes: Anton para los titulares de cartel y Space Grotesk para el texto.
- **Mobile-first**: todo se escribe primero para 360px y crece con `xs:`, `sm:`, `md:`, `lg:` y `xl:`. Los titulares gigantes van subiendo de tamaño por breakpoint y vuelven a bajar en `lg`, cuando el hero pasa a dos columnas y cada columna es más estrecha.
- **Flex o grid**:
  - **Grid** para todo lo que es rejilla en dos dimensiones: los pasos (1 → 2 → 4 columnas), el bento de ventajas (6 columnas con `col-span` y `row-span`), el cartel (1 → 2 → 3), el hero y las cifras.
  - **Flex** para filas o columnas sueltas: nav, botones, cabeceras de sección, el interior de las tarjetas (`mt-auto` empuja el precio abajo) y la cinta de géneros.
  - Solo uso `absolute` para la decoración (halo, sello, letra gigante de las portadas).
- **Modo oscuro**: `@custom-variant dark` con la clase `.dark` en `<html>`. Un script en el `<head>` la pone antes de pintar, según lo guardado o, si no hay nada, según el sistema. Toda la página, cartel incluido, sigue al tema: en claro es papel (`paper`/`bone`) y en oscuro, negro de sala (`ink`/`coal`). Las portadas de color son iguales en los dos temas.
- **Tokens semánticos de superficie**: en vez de repetir pares como `bg-bone dark:bg-coal`, los componentes usan `bg-surface`, `bg-raised`, `text-fg`, `text-muted`, `text-dim`, `border-edge`, `text-accent` y `text-alert`. Son variables (`--surface`, `--fg`…) que se definen en `:root` y se redefinen en `.dark`; `@theme inline` las convierte en utilidades. Cambiar de tema es cambiar seis variables, no tocar cada elemento.
- **Contraste (WCAG AA)**: medí cada texto atenuado con la fórmula de contraste de WCAG. `ink/30` (2:1), `ink/40` (2,6:1), `smoke` sobre claro (2-2,3:1) y el rosa `hot` sobre papel (2,6-3:1) no llegaban, así que añadí `olive` para el texto secundario en claro (5,5-6,3:1), `dim` para lo atenuado a propósito (≥ 3,4:1 en los cuatro fondos; solo en texto grande) y `hot-deep` para el rosa sobre claro (4,6-5,3:1).
- **Sin `overflow-x` en `body`**: cada elemento que se sale lo recorta su propio contenedor (el halo, el hero; la cinta girada, un envoltorio con `overflow-hidden`; el sello, la tarjeta final). Lo comprobé en Firefox a 360px y en los dos temas: el ancho de la página es 360 exactos, sin scroll horizontal.
- **Escala en `@theme`**: titulares de sección con `text-section` y `text-headline` (`clamp()`, el mismo tamaño en todas las secciones), `text-giant`/`text-mega` para las cifras gigantes, `leading-poster`/`leading-crush`, espaciado vertical `section`/`section-lg` y `halo` para el tamaño del halo. Ya no quedan valores arbitrarios de color, tamaño ni interlineado (solo las columnas del hero, `grid-cols-[1.15fr_1fr]`).
- **Animaciones (reto bonus)**:
  - Seis animaciones registradas en `@theme` como `--animate-*` con sus `@keyframes`: `rise`, `marquee`, `eq`, `float`, `spin-slow` y `glow`.
  - Una utilidad funcional `anim-delay-*` para escalonar las entradas.
  - Todas van con `motion-safe:`. Con `prefers-reduced-motion` la página se ve completa y quieta.
- **Accesibilidad**: los filtros son botones con `aria-pressed`, que además da el estilo con la variante `aria-pressed:`. La FAQ usa `<details>` nativo. El formulario tiene `label` y mensaje `aria-live`. La decoración va con `aria-hidden` y hay `:focus-visible` visible en los dos temas.

## Uso de IA

- **Herramienta**: Claude Code (Claude Opus), en la terminal y sobre este repositorio.
- **Qué hizo la IA**: le propuse la idea (landing de Akkorde-on, moderna y con muchas animaciones) y escribió una primera versión del código por fases, una por commit. Yo revisé y acepté cada propuesta y pedí los cambios que quería.
- **Prompts reales**:
  1. «Vamos a hacer la práctica 5 de web, la de Tailwind. Escríbelo tú, yo te digo qué cambiar y qué cosas hacer. Una landing de Akkorde-on, pero hazla a tope de guapa: moderna, con muchas animaciones.»
  2. Propuesta de la IA que acepté: «Proyecto Vite + tailwindcss + @tailwindcss/vite; fases: configuración y @theme → hero mobile-first → secciones con grid → modo oscuro → animación bonus → README, con un commit por fase.»
  3. Tras la corrección (62/70 en la rúbrica), le pasé el feedback entero: «Aplica los cambios, arréglalo y mejóralo». Propuso tokens semánticos de superficie, nuevos colores medidos con la fórmula de contraste y recortar cada desborde en su contenedor; lo revisé y lo acepté.
- **Cómo lo verifiqué**:
  - `npm run build` sin errores después de cada fase.
  - Comprobé que el CSS final lleva los `@keyframes` y las utilidades `anim-delay-*`.
  - Revisé la página en el navegador a 360, 768 y 1280px y en los dos temas, con reduced motion activado y navegando con el teclado.
  - Después de la corrección: contraste calculado color a color y ancho de página medido a 360px en Firefox sin `overflow-x` en `body` (360 exactos en los dos temas).
- **Qué escribí a mano**: los cambios que pedí sobre la propuesta (textos, colores y ajustes). Los textos de marca, la persona (Valentino) y la cifra de la OCU salen del kit común de mi equipo de PRO3.

## Autopsia

1. **Modo oscuro por clase en vez de solo `prefers-color-scheme`.** Lo más sencillo era dejar la variante `dark:` por defecto de Tailwind, que sigue al sistema operativo. Lo descarté porque así el usuario no puede elegir, y una landing con un botón de tema que no hace nada queda peor. El precio es un script en el `<head>` que pone la clase antes de pintar: si fuera en `main.js`, la página parpadearía en claro al cargar.
2. **Aparición al hacer scroll con `IntersectionObserver` + una animación de `@theme`, en vez de una librería (AOS, GSAP) o del evento `scroll`.** Una librería pesaría más que toda la página y escondería justo lo que la misión quiere que se vea, que son las animaciones en Tailwind. El evento `scroll` se dispara decenas de veces por segundo y obliga a calcular posiciones a mano. El observer avisa solo cuando el elemento entra, y luego deja de observarlo. Lo discutible es que el contenido empieza con `opacity: 0`. Por eso solo se esconde si hay JS (clase `.js`) y si el usuario no ha pedido menos movimiento: si el JS falla, no se queda la página en blanco.
