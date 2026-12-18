# Mision 1 · Inscripcion a la hackathon «HackU-tad 2026» 📋

🟡 IA como pair · 60-75 min · nivel 2

🎯 Formulario multi-campo con RHF + Zod, validacion cruzada y `reset` tras el envio. 400 plazas, 900 interesados: si deja pasar datos malos, caos.

Practicas: `useForm`, `register`, `zodResolver`, `z.enum`, `z.literal`, `.refine`, checkbox multiple, `reset`, `isSubmitting`.

## Fases

1. El esquema primero (`esquema.js`): nombre, email, nivel (`z.enum`), lenguajes (array, al menos uno), github (URL opcional), aceptaNormas (`z.literal(true)`).
2. Validacion cruzada: nivel «avanzada» ⇒ github obligatorio. Error en github con `path`.
3. El formulario: `useForm({ resolver, defaultValues })`; lenguajes = checkboxes con el mismo `register` y distinto `value`.
4. Envio y limpieza: `setTimeout` de 1 s, «¡Inscripcion recibida! 🎉», `reset()`, boton con `isSubmitting`.

## Criterios de aceptacion

- [x] Con el formulario vacio, al pulsar «Inscribirme» aparecen todos los errores y `onSubmit` no se ejecuta (el resolver bloquea el envio).
- [x] No se puede enviar sin marcar al menos un lenguaje (`min(1)` en el array).
- [x] Nivel «avanzada» + github vacio + resto correcto → error en el campo github (`.refine` con `path: ["github"]`).
- [x] Nivel «principiante» + github vacio → se envia (`.optional().or(z.literal(""))`).
- [x] Tras un envio correcto, el formulario queda limpio y se ve el mensaje de exito.
- [x] El boton muestra «Enviando…» y esta deshabilitado durante el envio.
- [x] El `<form>` tiene `noValidate` y todos los mensajes los pone Zod.

(Marcados por construccion del codigo; falta probarlos a mano en el navegador.)

## Retos extra (hechos)

- `tallaCamiseta` con `z.enum(["S", "M", "L", "XL"])` y un `<select>`.
- Contador de caracteres de `nombre` con `watch("nombre")`: `watch` suscribe el componente al valor, asi que el formulario se vuelve a renderizar en cada tecla; es el precio de leer un valor en vivo (sin `watch` no habria renders).

Solucion: `esquema.js` y `Hackathon.jsx`.
