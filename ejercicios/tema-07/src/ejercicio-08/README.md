# Ejercicio 8 · Red simulada

**Enunciado.** Con `ListaMisiones`, los tres tests canonicos: datos, error del servidor (`ok: false`) y error de red (`mockRejectedValue`). Restaura los stubs en `afterEach` y pasa la suite con `--coverage`.

**Ficheros.** `ListaMisiones.jsx`, `ListaMisiones.test.jsx`

**Correr.** `npm run test:run -- src/ejercicio-08`

**Notas.** `vi.stubGlobal('fetch', ...)` y `vi.unstubAllGlobals()` en `afterEach`. Lineas sin cubrir: ver README raiz.
