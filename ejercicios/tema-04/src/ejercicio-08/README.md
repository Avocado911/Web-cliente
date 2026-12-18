# Ejercicio 8 · Migracion a TanStack Query

Reescribe el ejercicio 7 con `useQuery`. Configura el `QueryClientProvider`. Compara la cantidad de codigo y los estados (`isPending`, `isError`, `data`). Anade un segundo componente que pida la misma `queryKey` y observa en las herramientas de red que no se hace una segunda peticion (dedupe).

Solucion: `Ejercicio08.jsx`. El `QueryClientProvider` esta en `src/main.jsx` (un unico `QueryClient` para toda la app). Reutiliza `obtenerPosts` del ejercicio 7.

## Comparacion

| | Ejercicio 7 (fetch + useEffect) | Ejercicio 8 (useQuery) |
|---|---|---|
| Estados | 3 `useState` escritos a mano | `isPending`, `isError`, `error`, `data` que da la libreria |
| Efecto | `useEffect` + `AbortController` + limpieza | ninguno |
| Lineas del componente | unas 20 solo de logica de carga | unas 5 (la llamada a `useQuery`) |
| Cache | no hay: cada componente vuelve a pedir | por `queryKey`, compartida |
| Reintentos / refetch al reenfocar | a mano | automatico |
| Race conditions | las gestiono yo con el abort | cada `queryKey` sabe cual es la peticion vigente |

## Dedupe

Con el segundo componente montado, en Network (filtro Fetch/XHR) solo aparece UNA peticion a `/posts`, y el contador de la pagina sigue en 1: los dos `useQuery` con `["posts-ej8"]` comparten la misma peticion y la misma cache. (Lo he razonado por como funciona la libreria; la comprobacion en DevTools queda para cuando lo abras en el navegador.)
