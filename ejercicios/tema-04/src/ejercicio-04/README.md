# Ejercicio 4 · Campos avanzados y reset

Formulario de "alta de producto" con un `<select>` de categoria, un grupo de checkbox de "etiquetas" (resultado en array) y `defaultValues`. Tras un envio correcto (simulado con `setTimeout`) llama a `reset()` y muestra un mensaje de exito durante 3 segundos.

Solucion: `Ejercicio04.jsx`. Los checkbox comparten `register("etiquetas")` con distinto `value` y por eso `data.etiquetas` es un array (`defaultValues.etiquetas = []`). El mensaje se oculta con un `setTimeout` dentro de un `useEffect` que depende del estado `exito` (con limpieza).
