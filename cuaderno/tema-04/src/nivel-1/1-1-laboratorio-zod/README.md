# 1.1 Zod en el laboratorio

10 min · sin IA · nivel 1 · sin React

Escribe `laboratorio.js` con el esquema `esquemaJugador` (alias ≥ 3, email, nivel entero 1-99 con `z.coerce.number()`) y:

- `.parse()` con un objeto correcto: muestra el resultado.
- Objeto con `nivel: "42"` (string): observa que `z.coerce` lo convierte.
- Objeto invalido con `.parse()`: mira el error que se lanza.
- El mismo con `.safeParse()`: pinta `resultado.error.issues`. ¿Que campos fallan y con que mensajes?

Objetivo cumplido si explicas con tus palabras cuando usarias `.parse` y cuando `.safeParse`. Logro 🧪 Quimica con Zod.

Solucion: `laboratorio.js`. Ejecutar con `npm run lab`.

## Cuando usar cada uno

- `.parse()` lanza un `ZodError` si algo no cuadra. Lo uso cuando un dato malo es un fallo que debe cortar el flujo y alguien lo captura: por ejemplo dentro de la `queryFn` de TanStack Query, donde el error acaba en `isError`.
- `.safeParse()` no lanza: devuelve `{ success, data }` o `{ success: false, error }`. Lo uso cuando quiero decidir yo que hacer con el fallo (mostrar mensajes por campo, ignorar el dato, seguir) sin `try/catch`.
