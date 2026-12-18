# Ejercicio 7 · fetch a mano

Escribe una funcion de servicio `obtenerPosts()` que haga GET a `https://jsonplaceholder.typicode.com/posts`, compruebe `response.ok`, parsee el JSON y lo devuelva. Consumela desde un `useEffect` gestionando los estados `cargando`, `error` y `datos`. Anota que partes te resultan repetitivas.

Solucion: `servicios.js` (`obtenerPosts`) y `Ejercicio07.jsx`.

## Que me resulta repetitivo

- Tres `useState` (`posts`, `cargando`, `error`) para una sola peticion; en cada componente que lea datos se repiten.
- El `AbortController` y la limpieza del efecto, para no actualizar un componente desmontado.
- Distinguir `AbortError` de un error real en el `catch`.
- Poner `setCargando(false)` en `finally` y acordarse de no dejar `error` viejo si se reintenta.
- Nada de cache: si otro componente pide lo mismo, se hace otra peticion; tampoco hay reintentos ni refetch al volver a la pestana.
