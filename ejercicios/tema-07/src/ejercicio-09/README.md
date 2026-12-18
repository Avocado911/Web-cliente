# Ejercicio 9 · El formulario a examen

**Enunciado.** Prueba un formulario RHF + Zod: errores accesibles al enviar vacio (`findByText`), corregir un campo borra su error, envio valido entrega los datos a un callback espia. Campos con `getByLabelText`.

**Ficheros.** `FormularioContacto.jsx`, `FormularioContacto.test.jsx`

**Correr.** `npm run test:run -- src/ejercicio-09`

**Notas.** Cada `<input>` tiene su `<label htmlFor>` y los errores llevan `role="alert"` y `aria-describedby`.
