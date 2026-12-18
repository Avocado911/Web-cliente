# Ejercicio 11 · (Reto) Mini dashboard

Combina todo: una cabecera fija (`sticky top-0`), una rejilla de tarjetas de estadísticas responsiva, soporte de modo oscuro y componentes reutilizables. Ordena las clases con `prettier-plugin-tailwindcss`.

- Cabecera `sticky top-0` con el botón de tema (reutiliza `<Boton>` del ejercicio 10).
- Rejilla `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` de `<StatCard>` generadas con `.map()`.
- Variación con signo y flecha además del color.
- Prettier: `.prettierrc` con `prettier-plugin-tailwindcss` (devDependency). Se ha ejecutado `npx prettier --write src/ejercicio-11`; las clases quedan en el orden canónico.
