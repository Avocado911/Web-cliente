# Ejercicio 6 · Auditoria de accesibilidad

Vuelve al formulario del ejercicio 3 y pasale la prueba de fuego de la seccion 4: guarda el raton y completalo solo con el teclado. Despues blindalo: etiquetas asociadas, `autocomplete`, `aria-invalid` y `aria-describedby` desde `formState.errors`, `role="alert"` en los errores, `setFocus` al primer campo con error y una region `role="status"` que anuncie el exito.

Solucion: `Ejercicio06.jsx` (reutiliza el esquema de `../ejercicio-03/esquema.js`).

Lo que se ha anadido respecto al ejercicio 3:

- `label htmlFor` unido al `id` de cada input (ningun placeholder suelto).
- `autoComplete`: `name`, `email`, `new-password`.
- `aria-invalid` y `aria-describedby` calculados desde `errors` (y desde el texto de ayuda del email).
- `role="alert"` en cada mensaje de error.
- `setFocus` al primer campo con error en el callback de envio invalido.
- `role="status"` siempre montado, con el mensaje de exito dentro.

## Prueba con teclado (lo que debe pasar)

- Orden de Tab: coincide con el orden visual (nombre, email, edad, contrasenas, terminos, boton).
- Al enviar vacio el foco salta al primer campo con error (nombre) y el lector anuncia su mensaje por el `role="alert"`.
- La casilla de terminos se marca con Espacio.
- Pendiente de hacer a mano: comprobarlo con el teclado en el navegador y escucharlo con VoiceOver o TalkBack.
