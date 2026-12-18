# Ejercicio 3 · Registro validado con Zod

Reescribe el formulario de registro de la unidad usando `zodResolver`. Anade un campo `edad` (mayor de 18, con `z.coerce.number()`) y la validacion cruzada de que las dos contrasenas coincidan con `.refine`.

Solucion: `esquema.js` (esquema + `.refine` con `path: ["repetir"]`) y `Ejercicio03.jsx`.
