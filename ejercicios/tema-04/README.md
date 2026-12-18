# Ejercicios propuestos · Tema 4 (Formularios y peticiones HTTP)

Un solo proyecto de Vite con React. Cada ejercicio en `src/ejercicio-NN/` con su enunciado en el README; `App.jsx` deja elegir cual se ve. El `QueryClientProvider` esta en `src/main.jsx`.

```bash
npm install
npm run dev
```

Librerias: `react-hook-form`, `zod`, `@hookform/resolvers`, `@tanstack/react-query`, `dompurify` y `react-select` (ejercicio 5). El ejercicio 12 lee `VITE_API_URL` (copia `.env.example` a `.env`; si falta, usa jsonplaceholder).

1. **Input controlado basico.** Input controlado que muestra debajo el numero de caracteres y el texto en mayusculas.
2. **Login con React Hook Form (sin Zod).** Email y password con `register` y reglas basicas (`required`, `minLength`, `pattern`); errores y boton deshabilitado con `isSubmitting`.
3. **Registro validado con Zod.** Registro con `zodResolver`, campo `edad` (mayor de 18, `z.coerce.number()`) y contrasenas coincidentes con `.refine`.
4. **Campos avanzados y reset.** Alta de producto con `<select>`, grupo de checkbox (array) y `defaultValues`; tras enviar (con `setTimeout`) `reset()` y mensaje de exito 3 segundos.
5. **Controller con un componente de terceros.** `react-select` dentro de un formulario RHF con `Controller` y eleccion obligatoria.
6. **Auditoria de accesibilidad.** El formulario del 3, solo con teclado y blindado: labels, `autocomplete`, `aria-invalid`, `aria-describedby`, `role="alert"`, `setFocus` y `role="status"`.
7. **fetch a mano.** Servicio `obtenerPosts()` con `response.ok`, consumido desde `useEffect` con estados `cargando`, `error`, `datos`; anotar lo repetitivo.
8. **Migracion a TanStack Query.** El 7 con `useQuery`, `QueryClientProvider`, comparacion y dedupe con un segundo componente con la misma `queryKey`.
9. **Validar respuesta con Zod.** Esquema de post con `.parse()` en la `queryFn`; romperlo a proposito y ver `isError`.
10. **useMutation + invalidacion.** Formulario para crear un post, `invalidateQueries(["posts"])` en `onSuccess` y feedback de carga, error y exito.
11. **XSS y donde vive el token.** Componente `Bio` (JSX, `dangerouslySetInnerHTML`, DOMPurify) y dos frases en el README sobre donde guardar el token.
12. **(Integrador) Mini-app CRUD.** Lista con `useQuery`, alta con RHF + Zod + `useMutation`, borrado con otra mutacion, `VITE_API_URL` y capa de servicios.
