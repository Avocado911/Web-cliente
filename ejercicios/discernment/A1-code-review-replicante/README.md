# Actividad A1 · Code review al replicante 🤖

50 min · individual o parejas · prepara la mision M3

Una IA ha generado `Leaderboard.jsx`, el ranking de un juego. Compila, se renderiza y a primera vista funciona. Pero contiene 3 bugs sutiles y 2 malas practicas, y quien lo entregue tal cual sufrira en la defensa.

Tarea: un informe tipo pull request review con una entrada por defecto:

- Donde esta (linea o fragmento).
- Por que es un defecto, con el concepto de la U3 que lo explica (inmutabilidad, estado derivado, dependencias de efectos, keys…).
- El arreglo propuesto (codigo).
- Como lo demostrarias en el navegador (pista: StrictMode es tu amigo).

## Criterios de aceptacion

- [ ] Las 5 entradas: 3 bugs y 2 malas practicas.
- [ ] Cada entrada cita el concepto que la justifica, no solo «esto esta mal».
- [ ] Los arreglos no introducen estado nuevo donde bastaba derivar.
- [ ] Sabes reproducir en vivo al menos 2 de los defectos.

`Leaderboard.jsx` viene del PR de la rama `revision-es` de `rpmaya/webi-a1-code-review`. Copia sin tocar en `Leaderboard.original.jsx`; version corregida en `Leaderboard.corregido.jsx`.

# Review de `Leaderboard.jsx`

Reparto: bugs 1-3, malas practicas 4-5.

## 1. Bug · `lista.sort(...)` muta el estado (linea 14)

- Por que: `sort` ordena el array en el sitio y devuelve la misma referencia. React compara con `Object.is`, ve el mismo array y no repinta. Ademas, en el primer render `lista` es el mismo array que la prop `jugadores`, asi que tambien se muta una prop. Concepto: inmutabilidad (U3).
- Arreglo: `setLista([...lista].sort((a, b) => b.puntos - a.puntos));`
- Demostracion: pulsar «Ordenar por puntos» y ver que no cambia nada (o cambia con retraso al provocar otro render, por ejemplo borrando un jugador). Un `console.log(lista === jugadores)` en el primer render da `true`.

## 2. Bug · `key={i}` en una lista dinamica (linea 27)

- Por que: la key es el indice, no la identidad del jugador. Al ordenar o borrar, React reutiliza los nodos por posicion y asocia mal el estado/DOM interno de cada `<li>`. Concepto: keys estables.
- Arreglo: dar un `id` a cada jugador y usar `key={j.id}`.
- Demostracion: anadir temporalmente un `<input />` dentro del `<li>`, escribir algo en el de KIRA, borrar el de arriba: el texto se queda en la fila de la posicion, no en KIRA.

## 3. Bug · `total` como estado redundante con un efecto sin dependencias (lineas 7, 9-11)

- Por que: `total` se puede calcular de `lista.length`. Guardarlo y sincronizarlo con `useEffect` sin array de dependencias hace que el efecto corra tras cada render y que el titulo pinte un render con el valor viejo antes de corregirse. Conceptos: estado derivado, dependencias de efectos.
- Arreglo: eliminar el estado y el efecto, y escribir `lista.length` en el titulo.
- Demostracion: `console.log("render", lista.length, total)` en el cuerpo del componente: tras borrar, se ve un render con `total` desfasado y otro justo despues; con el arreglo hay uno solo. StrictMode (ya activo en `main.jsx`) duplica los renders y deja el desfase mas claro.

## 4. Mala practica · copiar la prop al estado (linea 6)

- Por que: `useState(jugadores)` solo usa el valor inicial; si el padre pasa una lista nueva, el componente la ignora (estado duplicado de la prop). Concepto: una sola fuente de verdad, estado derivado/levantado.
- Arreglo: el estado es solo lo que cambia aqui (ids borrados y criterio de orden), y la lista visible se deriva de `jugadores`. Ver `Leaderboard.corregido.jsx`.

## 5. Mala practica · identificar por `nombre` y datos sin `id` (lineas 17-18, 38-43)

- Por que: `eliminar(nombre)` borra a todos los que compartan nombre, y sin id tampoco hay key estable. Ademas `jugadores` se recrea en cada render de `App`. Concepto: identidad estable de los datos.
- Arreglo: `id` en cada jugador, `eliminar(id)`, y el array de datos fuera del componente (constante de modulo).

## Criterios

- [x] 3 bugs y 2 malas practicas, cada uno con su concepto.
- [x] Los arreglos no anaden estado nuevo donde bastaba derivar (`total` desaparece; la lista visible se deriva).
- [x] Reproducibles en vivo: 1 (ordenar no repinta), 2 (input con key de indice) y 3 (console.log del render).
