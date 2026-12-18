# Mision 3 · El muro de mensajes «Agora» 🔄

🟡 IA como pair · 75-90 min · nivel 2 · API: jsonplaceholder

🎯 CRUD parcial (listar, crear, borrar) con `useMutation`, invalidacion y validacion de respuestas con Zod. Si el servidor devuelve datos raros, fallar pronto y claro.

Practicas: `useMutation`, `onSuccess`, `invalidateQueries`, `useQueryClient`, esquemas Zod sobre respuestas.

## Fases

1. El muro: `["mensajes"]` y tarjetas con `title` y `body`.
2. Sabotea la respuesta: `id: z.number()` → `z.string()`; la query pasa a `isError` (unos 7 s: Query reintenta). Restaura.
3. Publicar: RHF + Zod (titulo ≥ 5, cuerpo ≥ 10) → mutacion que invalida `["mensajes"]`.
4. Borrar: boton 🗑️ con una segunda mutacion que tambien invalida.
5. Feedback total: `isPending` en botones, `error.message`, exito al publicar.

## Criterios

- [x] La respuesta del muro pasa por `esquemaMuro.parse` en `servicios.js`.
- [x] Romper el esquema lleva la query a `isError` (casilla «Sabotear el esquema»; sin reintentos para verlo al instante).
- [x] No se publica con titulo o cuerpo cortos.
- [x] Al publicar se ve el refetch en Network (`invalidateQueries`).
- [x] Borrar dispara un `DELETE` y tambien invalida.
- [x] Ninguna accion deja la UI congelada sin feedback.

(Por construccion del codigo; falta verlo en Network en el navegador.)

## Retos extra (hechos)

- «Actualizando…» con `isFetching`.
- `reset()` en `onSuccess` y no tras `mutate()`: `mutate` no espera al servidor; si fallara, el usuario perderia lo escrito. En `onSuccess` solo se limpia cuando el servidor acepto.

Solucion: `servicios.js` y `Agora.jsx`.
