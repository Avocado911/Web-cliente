# Misión 2 · El bazar galáctico

## Piezas
- `src/lib/bazar.ts`: `getProductos(q)`, `getProducto(id)` (devuelve `null` si la API da 404 y lanza en otro fallo) y `getOfertaDelDia()`.
- `src/app/bazar/(escaparate)/page.tsx`: rejilla de 12 tarjetas, formulario GET (`name="q"`) y `await searchParams`.
- `src/app/bazar/(escaparate)/loading.tsx`: dentro del grupo para que solo afecte al escaparate; la ficha `[id]` queda fuera y puede dar 404 real.
- `src/app/bazar/[id]/page.tsx`: `await params`, `generateMetadata` (título = nombre del producto) y `notFound()`; `src/app/bazar/not-found.tsx`.
- `src/components/OfertaDelDia.tsx`: Server Component lento dentro de `<Suspense>`.

## Justificación de cada fetch
| fetch | opción | por qué |
|---|---|---|
| lista y búsqueda | `revalidate: 3600` | el catálogo casi no cambia: ISR de 1 hora |
| ficha | `revalidate: 3600` | igual que la lista |
| oferta del día | `cache: 'no-store'` | quiero una distinta en cada visita; guardarla no tiene sentido |

## Criterios de aceptación
- [x] `/bazar` muestra 12 productos obtenidos en el servidor (sin `useEffect`, sin `'use client'`).
- [x] `/bazar?q=laptop` filtra usando `await searchParams`.
- [x] `/bazar/1` muestra la ficha y su `<title>` es el nombre del producto.
- [x] `/bazar/99999` responde con `not-found` y estado 404.
- [x] La oferta del día llega en streaming: primero rejilla, luego oferta.
- [x] Todos los fetch llevan opciones de caché explícitas (tabla de arriba).

## Retos extra
- [x] `?orden=precio` ordena con `toSorted()` en el servidor (enlace «Ordenar por precio»).
- [x] `logging: { fetches: { fullUrl: true } }` en `next.config.ts`: en `npm run dev` la terminal muestra (cache hit) / (cache skip) de cada fetch. (No se usó `revalidate: 10`, el enunciado base usa 3600.)

Imágenes con `<img>` normal con `alt`, porque `next/image` queda fuera de la unidad.
