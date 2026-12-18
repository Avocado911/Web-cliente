# Ejercicio 9 · Validar la respuesta con Zod

Define un esquema Zod para un post (`id`, `title`, `body`, `userId`) y usalo con `.parse()` dentro de la `queryFn` del ejercicio 8. Prueba a romper el esquema a proposito (cambia un tipo) y comprueba que la query pasa a `isError`.

Solucion: `esquema.js` (esquema correcto y version rota con `id: z.string()`) y `Ejercicio09.jsx`. La casilla "Romper el esquema" cambia al esquema roto: `.parse()` lanza `ZodError`, la `queryFn` rechaza y `isError` pasa a `true`. Uso `retry: false` para verlo al instante.
