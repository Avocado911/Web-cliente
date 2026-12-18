# Ejercicio 10 (reto) · La regresion documentada

**Enunciado.** Buscar un bug real en una entrega de M3 o M4, escribir el test que lo reproduce (rojo), arreglarlo (verde), dejar el test en la suite y documentarlo.

## El bug

Entrega: M3 (`arena/mision-03`), funcion `calcularEstadisticas` de `src/logica/datos.js` (alimenta el panel «Libros por decada»).

Las decadas se ordenaban con `a.decada.localeCompare(b.decada)`, es decir **como texto**. Las etiquetas son `"850s"`, `"1990s"`... y como texto `"850s"` es mayor que `"1990s"` porque se compara el caracter `'8'` con `'1'`. Con libros anteriores al anio 1000 (que OpenLibrary tiene) la decada antigua salia la **ultima** del grafico en vez de la primera. Con libros del 1000 en adelante todas las etiquetas tienen 4 cifras y el orden de texto coincide con el cronologico, por eso nadie lo vio.

## El test que lo reproduce (en rojo)

`estadisticas.test.js` → «ordena las decadas por fecha, no como texto»: con libros de 1995, 850, 2003 y 1203 espera `['850s', '1200s', '1990s', '2000s']`.

Salida real contra la copia con el bug (`estadisticas.js` antes del arreglo):

```
 ❯ src/ejercicio-10/estadisticas.test.js (7 tests | 1 failed) 28ms
   ❯ calcularEstadisticas (6)
     × ordena las decadas por fecha, no como texto ("850s" va antes que "1990s") 22ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/ejercicio-10/estadisticas.test.js > calcularEstadisticas > ordena las decadas por fecha, no como texto ("850s" va antes que "1990s")
AssertionError: expected [ '1200s', '1990s', '2000s', '850s' ] to deeply equal [ '850s', '1200s', '1990s', '2000s' ]

- Expected
+ Received

  [
-   "850s",
    "1200s",
    "1990s",
    "2000s",
+   "850s",
  ]

 ❯ src/ejercicio-10/estadisticas.test.js:15:42
     13|     const { decadas } = calcularEstadisticas(LIBROS_MEDIEVALES)
     14|
     15|     expect(decadas.map((d) => d.decada)).toEqual(['850s', '1200s', '19…
       |                                          ^
     16|   })
     17|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯

 Test Files  1 failed (1)
      Tests  1 failed | 5 passed | 1 expected fail (7)
```

El test no podia pasar antes porque el orden de texto pone `"850s"` despues de `"2000s"`.

## El arreglo

En la copia (`estadisticas.js`) el orden usa el numero de la decada:

```js
.toSorted((a, b) => Number.parseInt(a.decada, 10) - Number.parseInt(b.decada, 10))
```

Resultado: verde. El test se queda en la suite. La copia con el bug se conserva en `estadisticas-original.js` y un test con `it.fails` demuestra que esa version sigue fallando el mismo caso (si alguien la «arreglase» sin querer, ese test avisaria).

## Que bug cazaria cada test

- Orden de decadas con anios de 3 cifras → el de regresion.
- Cuenta por decada, lista vacia, libros sin anio → que agrupar o filtrar mal el `null` rompa el total.
- Media de paginas → redondeo y que los libros sin paginas no cuenten como 0.
- Mas antiguo → que se coja el de menor anio y no el primero.

## IA

Declarado: el bug y los tests son una propuesta de la IA que acepte tras ejecutarlos y ver el rojo con mis propios ojos; la entrega original de la Arena no se ha tocado.
