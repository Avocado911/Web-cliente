# 1.2 Tu primer formulario con register

15 min · sin IA · nivel 1

Formulario de «alta en la newsletter» con `alias` y `email`, solo con React Hook Form (sin Zod):

- Reglas en `register`: `required`, `minLength: 3` para el alias y `pattern` para el email.
- Mensajes de error debajo de cada campo.
- Al enviar, `console.log(data)`; simula el envio con `await new Promise((r) => setTimeout(r, 1000))` y deshabilita el boton con `isSubmitting`.
- Comprobacion clave: pon un `console.log("render")` en el cuerpo del componente y teclea. ¿Cuantos renders ves? Comparalo con un input controlado con `useState`.

Logro 🪶 Peso pluma.

Solucion: `Newsletter.jsx`. Incluye un input controlado debajo para comparar.

## Renders (por como funciona RHF)

- Teclear en alias/email: 0 renders nuevos del formulario; los valores se quedan en el DOM (campos no controlados).
- Teclear en el input controlado: 1 render de `Comparacion` por tecla (el estado vive en React).
- Solo se vuelve a renderizar el formulario cuando cambia algo que se lee de `formState` (aparece un error, `isSubmitting`).
