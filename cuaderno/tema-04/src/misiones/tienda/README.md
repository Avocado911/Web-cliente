# Mision 2 · Explorador de productos «TiendaLab» 🗺️

🟡 IA como pair · 75-90 min · nivel 2 · API: dummyjson.com

🎯 Listado, detalle y busqueda con TanStack Query v5: sin parpadeos, sin peticiones duplicadas, con estados de carga decentes.

Practicas: `QueryClientProvider`, `useQuery`, `queryKey` dependiente, `isPending` / `isError`, cache y dedupe.

## Fases

1. Infraestructura: `QueryClient` + `QueryClientProvider` en `main.jsx`.
2. El listado: `["productos"]`; titulo y precio; `isPending` e `isError`.
3. El detalle: al pulsar, guarda el id y usa `["producto", id]`.
4. La busqueda: input controlado + `["productos", "busqueda", texto]`: nueva peticion sin ningun `useEffect` tuyo.
5. Demuestra el dedupe: monta el listado dos veces y cuenta peticiones en Network.

## Criterios

- [x] Carga, error y datos con `isPending` / `isError` / `data`.
- [x] El detalle usa `["producto", id]` y cambia con el producto.
- [x] El buscador dispara peticiones sin `useEffect` propio (el unico efecto esta en el hook `useDebounced` del reto extra, que solo retrasa el texto).
- [x] Con dos listados, en Network solo hay una peticion (misma `queryKey` → misma query).
- [x] Con una URL rota la UI avisa y no revienta (casilla «Simular URL rota»).

(Por construccion del codigo; falta verlo en Network en el navegador.)

## Retos extra (hechos)

- `staleTime: 60_000` razonado en un comentario del codigo.
- Debounce de 300 ms (`useDebounced.js`).
- `isFetching` para «Actualizando…» / «Buscando…».
- `placeholderData: keepPreviousData` para que la busqueda no parpadee.

Solucion: `servicios.js` (capa de red), `useDebounced.js` y `Tienda.jsx`.
