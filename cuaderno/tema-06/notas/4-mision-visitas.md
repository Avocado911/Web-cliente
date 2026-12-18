# Misión 3 · El libro de visitas

## Piezas
- `src/lib/visitas.ts`: almacén en memoria en `globalThis`, tipo `Estado` y validación común a las dos puertas.
- `src/app/visitas/actions.ts`: Server Action `firmar(prev, formData)`; valida y devuelve `{ ok, mensaje }` (no lanza). Llama a `revalidatePath('/visitas')`.
- `src/components/FormularioVisita.tsx`: cliente. `useActionState` para el estado, `useFormStatus` en un hijo (`BotonFirmar`) para el botón.
- `src/app/visitas/page.tsx`: Server Component con `force-dynamic`.
- `src/app/api/visitas/route.ts`: GET (JSON) y POST (201, o 400 si faltan campos).

## Server Action o Route Handler
- Server Action: mutaciones internas de mi app (el formulario); se invoca como una función, sin crear endpoint, y aprovecha `revalidatePath`.
- Route Handler: API HTTP pública consumible desde fuera (curl, otra app, webhooks), con códigos de estado propios (201, 400).

## Criterios de aceptación
- [x] Campos vacíos → error sin recargar y sin perder lo escrito en el otro campo (se devuelven y se reponen con `defaultValue`).
- [x] Mientras se envía, el botón está deshabilitado y muestra «Firmando…».
- [x] Tras firmar, la visita aparece en la lista gracias a `revalidatePath`.
- [x] `GET /api/visitas` devuelve JSON; `POST` valida con 400 si faltan campos.
- [x] Una firma creada por curl aparece en `/visitas` al recargar. Prueba:
  `curl -X POST localhost:3000/api/visitas -H 'content-type: application/json' -d '{"autor":"curl","mensaje":"hola"}'`
- [x] Explicado en dos frases (sección anterior).

## Retos extra
- [x] Contador de firmas y fecha con `Intl.DateTimeFormat('es-ES')`.
- [x] Caracteres restantes en vivo: solo el textarea necesita estado de cliente (`CampoMensaje`); la lista de visitas y el contador de firmas siguen en el servidor.
