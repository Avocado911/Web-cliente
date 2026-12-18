# Ejercicio 12 · (Integrador) Mini-app CRUD

Combina todo: una lista de tareas con `useQuery`, un formulario validado con RHF + Zod para crear tareas con `useMutation` (e invalidacion), un boton de borrado (`DELETE` con otra mutacion) y la URL base leida de `VITE_API_URL`. Separa la capa de servicios en su propio modulo.

Estructura:

- `servicios/tareas.js`: la unica capa que conoce `fetch` y `VITE_API_URL`; la lista pasa por Zod.
- `esquemas/tarea.js`: esquema de la respuesta y del formulario.
- `componentes/ListaTareas.jsx`: `useQuery(["tareas"])` + borrado (mutacion + invalidacion).
- `componentes/FormularioTarea.jsx`: RHF + Zod + mutacion + invalidacion + `reset`.

## Variable de entorno

`VITE_API_URL` (ver `.env.example`; copialo a `.env`). El `.env` esta fuera de git (lo ignora el `.gitignore` de la raiz del repo). Si la variable no existe, el servicio usa `https://jsonplaceholder.typicode.com` por defecto. Con jsonplaceholder las escrituras son simuladas y no persisten: el ciclo mutacion → invalidacion → refetch se ve en Network, pero la lista no cambia.
