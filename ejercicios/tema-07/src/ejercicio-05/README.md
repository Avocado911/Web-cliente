# Ejercicio 5 · Contra el reloj

**Enunciado.** Implementa y prueba `debounce(fn, ms)` con temporizadores falsos: varias llamadas seguidas ejecutan solo la ultima y una posterior a la pausa vuelve a ejecutar.

**Ficheros.** `debounce.js`, `debounce.test.js`

**Correr.** `npm run test:run -- src/ejercicio-05`

**Notas.** `vi.useFakeTimers()` en `beforeEach` y `vi.useRealTimers()` en `afterEach`. Ningun test espera tiempo real.
