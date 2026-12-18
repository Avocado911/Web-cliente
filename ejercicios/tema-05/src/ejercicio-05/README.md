# Ejercicio 5 · Grid de tarjetas

Crea una cuadrícula que muestre 1 columna en móvil, 2 en tablet (`md:`) y 4 en escritorio (`lg:`), con `gap-6`. Renderiza las tarjetas con `.map()` sobre un array.

`grid-cols-1 md:grid-cols-2 lg:grid-cols-4`: mobile-first, el valor sin prefijo vale hasta que un breakpoint lo cambia.
