# Misión 1 · Operación Portfolio

## Piezas
- `src/lib/proyectos.ts`: datos tipados (`Proyecto`) y funciones `getProyectos`/`getProyecto`. Módulo de servidor, sin `useEffect`.
- `src/app/portfolio/layout.tsx`: cabecera y navegación de la sección; no afecta al resto del cuaderno.
- `src/components/EnlaceActivo.tsx`: la única hoja cliente de la misión. Usa `usePathname()` para resaltar el enlace de la ruta actual.
- `src/components/TarjetaProyecto.tsx` (reto): tarjeta reutilizable, Server Component sin directiva.
- `src/app/portfolio/proyectos/[slug]/page.tsx`: `await params`, `generateMetadata` y `notFound()`.
- `src/app/portfolio/not-found.tsx`: lo que sale con un slug inventado (con estado 404).

## Criterios de aceptación
- [x] `/portfolio`, `/portfolio/proyectos`, `/portfolio/proyectos/[slug]` y `/portfolio/contacto` funcionan.
- [x] El layout de `/portfolio` envuelve toda la sección y no afecta al resto.
- [x] «View Source» muestra el HTML ya renderizado con títulos y descripciones (Server Components).
- [x] `generateMetadata` produce un `<title>` distinto por proyecto (p. ej. «Memoria Cósmica | Cuaderno 6»).
- [x] Un slug inventado muestra `not-found.tsx` (404).
- [x] El único fichero de la misión con `'use client'` es `EnlaceActivo.tsx` (los otros dos del cuaderno son de las misiones 3 y reto).

## Retos extra
- [x] `description` y `openGraph` en los metadatos del detalle.
- [x] `<TarjetaProyecto>` reutilizable.
