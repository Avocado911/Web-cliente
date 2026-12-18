# Ejercicio 1 · Primera suite

**Enunciado.** Anade Vitest al proyecto, configura los scripts `test` y `test:run` y escribe una suite para `esBisiesto(anio)`. Dejala en modo watch, rompe la funcion a proposito y observa como (y cuan rapido) avisa.

**Ficheros.** `esBisiesto.js`, `esBisiesto.test.js`

**Correr.** `npm run test:run -- src/ejercicio-01`

**Notas.** Con `npm test` (watch) cambie `% 400` por `% 300` y el test del anio 2000 se puso rojo en menos de un segundo, al guardar, sin volver a lanzar nada. Vitest solo vuelve a correr los tests afectados por el fichero que cambia.
