# Ejercicio 4 · El espia

**Enunciado.** Implementa `reintentar(fn, veces)`. Pruebala con `vi.fn()`: llamadas justas, para al primer exito, re-lanza el ultimo error si se agotan.

**Ficheros.** `reintentar.js`, `reintentar.test.js`

**Correr.** `npm run test:run -- src/ejercicio-04`

**Notas.** `veces` es el numero total de intentos (no de reintentos extra). Es `async` para valer con funciones sincronas y asincronas.
