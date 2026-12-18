# Ejercicio 10 · useMutation + invalidacion

Anade un formulario para crear un post (POST a la API de pruebas). Usa `useMutation` y, en `onSuccess`, invalida la query `["posts"]`. Muestra feedback de carga, error y exito.

Solucion: `Ejercicio10.jsx`. Carga: boton deshabilitado con "Enviando…" (`isPending`). Error: `role="alert"` con `mutation.error.message`. Exito: `role="status"` con el id que devuelve la API. `invalidateQueries({ queryKey: ["posts"] })` provoca el refetch de la lista (se ve en Network; jsonplaceholder simula la escritura y no persiste, asi que el post nuevo no aparece en la lista).
