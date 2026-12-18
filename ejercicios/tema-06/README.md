# Ejercicios · Unidad 6 · Next.js 16 (App Router)

Un único proyecto Next.js 16 + TypeScript + Tailwind v4 (Turbopack) con los 10 ejercicios propuestos de la unidad, cada uno como ruta. Autor: Alfredo Muñoz Ortiz.

```bash
npm install
npm run dev      # http://localhost:3000 (la página de inicio enlaza a cada ejercicio)
npm run build    # build de produccion (comprueba tipos y params sin await)
npm run lint
```

Los datos de tareas y comentarios viven en memoria del servidor (`globalThis`, ver `src/lib/tasks.ts` y `src/lib/blog.ts`): se vacían al reiniciar el servidor.

## Los 10 ejercicios

| # | Ejercicio | Ruta | Dónde |
|---|---|---|---|
| 1 | Proyecto base: nombre con Tailwind; `layout.tsx`, `page.tsx` y `globals.css` están en `src/app/` | `/` | `src/app/page.tsx` |
| 2 | Tres rutas estáticas + barra de `<Link>` en el layout raíz | `/sobre-mi`, `/contacto`, `/proyectos` | `src/app/layout.tsx` |
| 3 | Ruta dinámica con `await params`, enlazada desde `/productos` (1, 2 y 3) | `/productos/[id]` | `src/app/productos/` |
| 4 | Server Component con un Client Component `<Reloj />` (`useState` + `useEffect`) | `/dashboard` | `src/components/Reloj.tsx` |
| 5 | Fetch en servidor a jsonplaceholder con las tres variantes de caché | `/usuarios` | `src/app/usuarios/`, `src/lib/users.ts` |
| 6 | Bloque lento (2 s) en `<Suspense>` + `loading.tsx` | `/usuarios` | `SlowBlock.tsx`, `loading.tsx` |
| 7 | Metadata estática en el layout y `generateMetadata` en `/productos/[id]` | `/productos/1` | `layout.tsx`, `productos/[id]/page.tsx` |
| 8 | Server Action + `useActionState` + `useFormStatus` + `revalidatePath` | `/tareas` | `src/app/tareas/` |
| 9 | Route Handler GET/POST consumido desde un Client Component con `fetch` | `/tareas-api` y `/api/tareas` | `src/app/api/tareas/route.ts` |
| 10 | Mini-blog: ISR, detalle con `generateMetadata`, `loading.tsx`, `not-found.tsx`, comentarios con Server Action | `/blog`, `/blog/[slug]` | `src/app/blog/` |

## Respuestas escritas

**4 · ¿Por qué `<Reloj />` debe ser Client Component?** Porque necesita estado que cambia (`useState`), un efecto con un temporizador (`useEffect` + `setInterval`) y la hora del navegador del usuario. Un Server Component se renderiza una sola vez en el servidor, no puede usar hooks de estado ni efectos y no se vuelve a ejecutar cada segundo. Solo el reloj lleva `'use client'`; el `/dashboard` que lo contiene sigue siendo de servidor y no envía su JavaScript al navegador. El reloj arranca en `null` para que el HTML del servidor y el primer render del cliente coincidan (si no, hay desajuste de hidratación).

**5 · Las tres variantes de caché.** Observado en `/usuarios` mirando la cabecera `date` de cada respuesta (si es la misma de antes, vino de caché):

- `cache: 'no-store'`: nunca se guarda; cada petición vuelve a la API (la `date` cambia en cada recarga). Es para datos personales o que cambian siempre; hace la ruta dinámica.
- `next: { revalidate: 30 }`: se guarda y se reutiliza durante 30 s; pasado ese tiempo la siguiente petición lo regenera (la `date` se quedó fija entre recargas hasta pasar 30 s). Es el ISR: para datos que toleran un pequeño retardo.
- Sin opciones: en Next 15 y 16 el `fetch` ya no se cachea por defecto, así que se comportó igual que `no-store` (la `date` cambiaba en cada recarga). Ojo: si la ruta se prerenderiza en el build (sin nada dinámico), ese dato queda congelado en la página estática hasta el siguiente despliegue; aquí no ocurre porque la ruta es dinámica.

**6 · Lo observado con streaming.** Con `curl` la primera respuesta llega en ~15 ms y el total en ~2 s: el HTML con el título y los tres bloques de usuarios sale enseguida y el bloque lento llega después, sustituyendo el fallback de `<Suspense>`. Sin `<Suspense>`, la página entera esperaría 2 s antes de mostrar nada. El `loading.tsx` de `/usuarios` es el mismo mecanismo aplicado a toda la página: Next envuelve `page` en un `<Suspense>` con ese fallback y se ve al navegar a la ruta mientras llegan los datos de los `fetch`.

**7 · Metadatos en el HTML servido.** Con `curl localhost:3000/productos/5` (o View Source con Ctrl+U) el HTML ya trae `<title>Producto 5 | Ejercicios Tema 6</title>` y la `description`, sin ejecutar JavaScript: lo ven los buscadores. El título de `/productos/[id]` sale de `generateMetadata` (usa el `id` tras `await params`) y el sufijo del `title.template` del layout raíz. En una SPA clásica esas etiquetas las pondría JavaScript en el navegador, tarde para el SEO.

## Notas de interpretación

- Ejercicio 10: los posts están en `src/lib/blog.ts` (con una espera simulada de 300 ms) en lugar de una API externa; `/blog` usa `export const revalidate = 60` (ISR). El `loading.tsx` está en `blog/(lista)/` para que solo afecte a la lista: con un `loading.tsx` encima de `[slug]` la respuesta ya se ha enviado con 200 cuando se llama a `notFound()` y un slug inexistente no devolvería 404.
- La validación de formularios es a mano (sin zod), porque la unidad no la exige.
- Los comentarios usan una `key` en el formulario para reponer lo escrito si hay error y vaciarlo si se publica.

## Despliegue en Vercel (pendiente del estudiante)

El ejercicio 10 pide desplegar el resultado. No se puede hacer desde aquí; pasos:

1. Subir el repositorio a GitHub (`git push`).
2. En vercel.com: Add New → Project → importar el repositorio.
3. En «Root Directory» elegir `ejercicios/tema-06` (Vercel detecta Next.js solo).
4. Deploy. Después, cada `git push` despliega de nuevo.
5. Alternativa por terminal: `npx vercel` dentro de `ejercicios/tema-06`.
6. Anotar aquí la URL pública: _pendiente_.

Limitación conocida: en Vercel (serverless) los datos en memoria (tareas y comentarios) pueden desaparecer entre peticiones, porque cada instancia tiene su propia memoria.
