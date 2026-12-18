# Reto jefe · La Gaceta

Mini-revista en `/gaceta` con 10 artículos de jsonplaceholder.

## Piezas
- `src/app/gaceta/layout.tsx`: cabecera de la revista y metadatos globales de la sección (`title.template`, `description`, `openGraph`).
- `src/app/gaceta/(portada)/page.tsx` y `loading.tsx`: portada. El `loading.tsx` va dentro del grupo `(portada)` porque, si envolviera al detalle, un 404 llegaría ya con estado 200.
- `src/app/gaceta/[id]/page.tsx`: `await params`, `generateMetadata`, `notFound()` si la API da 404.
- `src/app/gaceta/not-found.tsx`: personalizado, con enlace a la portada.
- `src/app/gaceta/[id]/acciones.ts`: Server Action `comentar()` con validación y `revalidatePath`.
- `src/components/Comentarios.tsx`: la hoja cliente (`useActionState` + `useFormStatus`).
- `src/components/MasComentados.tsx`: bloque secundario lento en `<Suspense>`.
- `src/lib/gaceta.ts`: fetch con `revalidate: 60` y almacén `Map<string, Comentario[]>` en `globalThis`.

## Justificación de `revalidate: 60`
Una revista no cambia cada segundo: con 60 s la portada sale de caché (rápida y sin saturar la API) y se regenera sola como mucho una vez por minuto, sin redesplegar.

## Autoevaluación (rúbrica)
| Criterio | Nivel | Por qué |
|---|---|---|
| Enrutamiento | 🥇 3 | portada y detalle, `loading.tsx`, `Link`, grupo `(portada)` y layout de sección |
| Data fetching e ISR | 🥇 3 | `revalidate: 60` justificado + streaming con Suspense en `MasComentados` |
| Rutas dinámicas | 🥇 3 | `[id]` con `await params`, `generateMetadata` y `not-found.tsx` personalizado |
| Server Actions | 🥇 3 | crea comentarios, valida con estado de error y pending, `revalidatePath` y comentarios por artículo |
| Frontera server/client | 🥇 3 | `'use client'` solo en `Comentarios.tsx` (la hoja) y justificado |
| Despliegue en Vercel | pendiente | el build pasa en local (1 punto); la URL pública depende del estudiante |

Con el despliegue hecho (URL pública, push que despliega, README con la URL) serían 18 puntos; sin él, 16 sobre 18 máximo posible aquí. El mínimo para superar el reto es 12 con la URL funcionando.

## Pendiente
- Despliegue en Vercel: ver el README.
