# Ejercicios propuestos · Tema 7 (Testing con Vitest y React Testing Library)

Un solo proyecto Vite + React con Vitest, jsdom, Testing Library (`react`, `jest-dom`, `user-event`) y `@vitest/coverage-v8`. Cada ejercicio vive en `src/ejercicio-NN/` con su codigo, su `.test.js(x)` al lado y un README con el enunciado.

## Como correrlo

```bash
npm install
npm test            # modo watch (desarrollo)
npm run test:run    # una pasada, para CI
npm run coverage    # una pasada con cobertura
npm run build && npm run lint
```

`src/setupTests.js` carga los matchers de jest-dom y hace `cleanup()` tras cada test. Queries siempre por rol, etiqueta o texto: ningun `data-testid`.

## Enunciados (resumen)

1. **Primera suite.** Vitest en un proyecto Vite, scripts `test`/`test:run`, suite para `esBisiesto(anio)`; watch, romperla y ver el aviso.
2. **Cazadora de limites.** `mediana(numeros)`: lista de casos limite antes del codigo, un test por caso, luego implementar (TDD).
3. **toBe o no toBe.** `agruparPorNivel(alumnos)` → `{ nivel: [alumnos] }`; una asercion con `toBe`, otra con `toEqual`; predecir cual falla.
4. **El espia.** `reintentar(fn, veces)` probada con `vi.fn()`.
5. **Contra el reloj.** `debounce(fn, ms)` con temporizadores falsos.
6. **El contador, por fin probado.** Contador +3 de la U3 con RTL + user-event; test contra la version con el bug de la instantanea.
7. **Lista de tareas.** Anadir, completar y borrar, por rol y user-event.
8. **Red simulada.** `ListaMisiones` con los tres tests canonicos de `fetch`, `afterEach` y `--coverage`.
9. **El formulario a examen.** RHF + Zod con `findByText`, correccion de un campo y envio a un callback espia.
10. **(Reto) La regresion documentada.** Bug real de M3/M4: test en rojo, arreglo, verde, README.

## Estado

| Ej. | Ficheros | Tests |
|---|---|---|
| 1 | `esBisiesto` | 4 |
| 2 | `mediana` | 10 |
| 3 | `agruparPorNivel` | 5 |
| 4 | `reintentar` | 5 |
| 5 | `debounce` | 3 |
| 6 | `Contador`, `ContadorConBug` | 6 (1 con `it.fails`) |
| 7 | `ListaTareas` | 6 |
| 8 | `ListaMisiones` | 4 |
| 9 | `FormularioContacto` | 4 |
| 10 | `estadisticas` (copia de M3) | 7 (1 con `it.fails`) |

Total: 54 (52 pasan + 2 `it.fails` esperados). Los ejercicios 6 y 7 usan **mi propia copia** del contador y la lista de tareas de la Unidad 3 (ejercicios 3 y 4 de `ejercicios/tema-03`).

## Respuestas escritas

### Ejercicio 2 · lista de casos limite (escrita antes del codigo)

- Array vacio: no hay mediana → `null`.
- Un solo elemento: es su propia mediana.
- Cantidad impar: el elemento central.
- Cantidad par: la media de los dos centrales.
- Numeros negativos (y mezcla con positivos).
- Desordenado: hay que ordenar, y numericamente (el `sort` por defecto compara texto: `[10, 2, 33]` quedaria mal).
- Repetidos.
- Decimales (comparar con `toBeCloseTo`, `0.1 + 0.2` no es exacto).
- No modificar el array original (`sort` muta).
- `null` / `undefined` / no-array: lanza `TypeError`.

### Ejercicio 3 · prediccion (escrita antes de ejecutar)

> Con `toBe` contra un objeto literal equivalente (`expect(agruparPorNivel(alumnos)).toBe({ A: [ana] })`) **fallara**: `toBe` usa `Object.is`, o sea compara la **referencia** y la funcion devuelve un objeto nuevo distinto del literal que escribo en el test, aunque tengan el mismo contenido. Con `toEqual` **pasara**: compara **valor**, recorre el objeto y los arrays por dentro.

Comprobado: se cumple. Es la misma idea de la Unidad 2: dos objetos con el mismo contenido son distintos si son referencias distintas (`{} === {}` es `false`). Por eso `toBe` solo es correcto para primitivos o para comprobar que es *el mismo* objeto (en el test lo uso asi con `resultado.A[0]`, que si es `ana`); para estructuras, `toEqual`. En la suite dejo el caso fallido como `.not.toBe` para que quede en verde y documentado.

### Ejercicio 8 · cobertura (`npm run coverage`)

Resultado de la ultima pasada (solo codigo de `src/ejercicio-*`):

- `ListaMisiones.jsx`: 100% de lineas y ramas. Los tres tests canonicos recorren las tres salidas del componente (`error`, cargando, lista) y los dos `throw`/`catch`. Como el componente es tan pequeno, no queda ninguna linea sin cubrir en el.
- Lo unico sin cubrir de toda la suite: la linea 17 de `ContadorConBug.jsx` (el boton "+1" de la version con bug, que nunca se pulsa) y la rama `: null` de la linea 14 de `estadisticas-original.js` (la media sin ningun libro con paginas; es la copia con bug y solo la usa un test). La rama `: t` de `alternar` en `ListaTareas.jsx` se veia sin cubrir hasta que anadi el test «completar una tarea no toca las demas».
- Leccion: 100% de cobertura no significa que no haya bugs (el bug del ejercicio 10 estaba en una linea que cualquier test de cobertura habria marcado como cubierta; lo cazo un caso concreto, anios de 3 cifras).

### Ejercicio 10

Bug, test y arreglo documentados en `src/ejercicio-10/README.md`.
