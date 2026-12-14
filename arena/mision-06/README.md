# 🔮 Biblioteca Arcana · Next.js

**Alfredo Muñoz Ortiz** · Web Development I, the Client · U-tad 2026-27

Misión M6 de la WebI Arena: "Boss Final: Next.js". Servidor y cliente, unidos por fin.

La Biblioteca Arcana de la [M2](../mision-02), la [M3](../mision-03) y la [M4](../mision-04) cierra la saga en **Next.js 16 con App Router**. Es un catálogo de 15 libros repartidos en cinco estanterías. Se puede buscar, ordenar, abrir la ficha de cada libro (con datos de OpenLibrary pedidos desde el servidor), guardar libros en una estantería personal y donar libros nuevos a través de un **API propio** (`/api/libros`). Los tests (Vitest y React Testing Library) son el extra de la U7.

## Cómo arrancarlo

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # versión de producción
npm test           # tests en modo watch (npm run test:run, una sola pasada)
```

Necesita Node 20 o superior. No hay variables de entorno: OpenLibrary es público.

## Rutas

```
src/app/
├── layout.tsx                 layout raíz: <html lang="es">, cabecera y pie (Server)
├── page.tsx                   /  portada: estanterías y destacados (estática, SSG)
├── not-found.tsx              404 de cualquier URL que no existe
├── error.tsx                  red de seguridad para errores sin boundary más cercano
├── libros/
│   ├── layout.tsx             layout anidado: menú de estanterías que no se desmonta
│   ├── (listado)/
│   │   ├── page.tsx           /libros?q=&estanteria=&orden=  (dinámica, filtra en servidor)
│   │   └── loading.tsx        esqueleto del catálogo
│   └── [slug]/
│       ├── page.tsx           /libros/dune  ficha + datos de OpenLibrary en <Suspense>
│       ├── not-found.tsx      el libro no existe → notFound()
│       └── error.tsx          OpenLibrary no responde → botón de reintentar
├── estanteria/page.tsx        /estanteria  los guardados (localStorage + API)
├── donar/page.tsx             /donar  formulario que hace POST al API
└── api/libros/
    ├── route.ts               GET (lista filtrada) · POST (donar)
    └── [slug]/route.ts        GET (un libro) · DELETE (retirar)
```

`(listado)` es un grupo de rutas: no añade nada a la URL, pero deja el `loading.tsx` del catálogo fuera de `/libros/[slug]`. Si estuviera en `libros/`, una ficha que no existe empezaría a enviarse con estado 200 y el esqueleto antes de saberse que es un 404 (la trampa del tema 6). Comprobado: `/libros/no-existe` responde **404** con `noindex`.

## Frontera servidor / cliente

Todo es Server Component salvo las hojas que necesitan algo del navegador:

| Componente de cliente | Por qué tiene `'use client'` |
|---|---|
| `NavLink` | `usePathname` para marcar la sección activa: el layout no se vuelve a pintar al navegar |
| `SearchBox` | estado del input y un `useEffect` con *debounce* de 300 ms que cambia la URL (`router.replace`). No filtra él: filtra el servidor al leer `searchParams` |
| `FavoriteButton` y `MyShelf` | `localStorage` solo existe en el navegador. `MyShelf` además consume el API con `fetch` |
| `DonationForm` | formulario controlado, validación en vivo y `POST` al API |
| `DeleteBookButton` | `onClick`, `confirm()` y `DELETE` al API |
| `error.tsx` (los dos) | los error boundaries de React siempre son de cliente |

Lo que cruza la frontera son datos serializables: un `slug` (string) o un `Book` (objeto plano), nunca funciones. El esquema de Zod (`lib/schema.ts`) se importa en los dos lados: el formulario lo usa para avisar antes y el `POST` para decidir de verdad.

## API propio

| Método y ruta | Respuestas |
|---|---|
| `GET /api/libros?q=&estanteria=&orden=` | **200** `{ total, books }` |
| `POST /api/libros` | **201** libro creado con cabecera `Location` · **400** si el cuerpo no es JSON o los datos no valen (con el error de cada campo) · **409** si ya hay un libro con ese título |
| `GET /api/libros/[slug]` | **200** libro · **404** |
| `DELETE /api/libros/[slug]` | **204** sin cuerpo · **403** si es del fondo original · **404** |

Lo consumen la propia app (`DonationForm` con POST, `MyShelf` con GET y `DeleteBookButton` con DELETE) y cualquiera con `curl`. Tras un POST o un DELETE se llama a `revalidatePath("/", "layout")` para que la portada estática y los contadores del menú se vuelvan a generar.

## Datos y errores

- **Fetch en servidor:** `WorkDetails` es un Server Component `async` que pide la obra a OpenLibrary con `next: { revalidate: 86400 }` (ISR: una ficha casi nunca cambia). El navegador nunca habla con OpenLibrary, salvo para las imágenes de portada.
- **Streaming:** la ficha sale enseguida y el bloque de OpenLibrary llega después, dentro de `<Suspense>`.
- **Errores:** si OpenLibrary devuelve 404, la ficha sale sin el bloque extra; si falla de otra forma (caída, 5xx, sin red), el error sube a `libros/[slug]/error.tsx`, que ofrece `retry()`. En Next 16.3+ `retry()` vuelve a pedir el segmento al servidor; `reset()` solo repintaría lo que ya había.
- **Not found:** `notFound()` en la ficha y en `generateMetadata`, con `not-found.tsx` propio, más uno global para cualquier URL.

## Tests (extra U7)

`npm run test:run`: 30 tests en 4 ficheros, todos en verde.

- `lib/filter.test.ts`: búsqueda sin tildes ni mayúsculas, solo espacios, estantería inventada (se ignora en vez de vaciar la lista), orden, y que la función no muta el array que recibe.
- `lib/schema.test.ts`: casos límite del esquema (año vacío, año actual frente al siguiente, páginas 0 o con decimales, título de solo espacios) y de `slugify`.
- `app/api/libros/route.test.ts`: los handlers se llaman directamente con un `Request` y se comprueba cada código de estado de la tabla de arriba. Solo se simula `revalidatePath`, que necesita el servidor de Next (es una frontera, no la lógica que se prueba).
- `components/DonationForm.test.tsx` (RTL, jsdom): con el formulario vacío no se llama al API, se pinta el 409 del servidor, el 201 navega a la ficha nueva y llegan números al API, y un fallo de red no borra lo escrito. Se busca por etiqueta y rol, sin `data-testid`.

**Test de regresión:** pensando casos límite salió que un título como `¡¿!?` pasaba la validación (más de 2 caracteres), pero su slug quedaba vacío y el libro acababa en `/libros/`. Primero escribí el test, que salió en rojo; después añadí un `refine` al esquema y pasó a verde. El test se queda en la suite.

## Decisiones

- **Filtrar en el servidor con `searchParams`** y no en el cliente con `useState`. La URL se puede compartir y recargar (`/libros?estanteria=gotico&q=drac`), al navegador llega la lista ya filtrada y la misma función `filterBooks` sirve a la página y al `GET` del API.
- **Sin librería de formularios:** a diferencia de la M4, aquí el formulario tiene seis campos y una sola petición. Con `useState` y el esquema de Zod se ve mejor qué pasa en cada código de estado.
- **Portadas con `<img>`** y no con `next/image`, que queda fuera del temario de la U6.
- `create-next-app` activa **Cache Components** por defecto en la 16.5. Lo quité de `next.config.ts`, como avisa el tema 6, porque cambia las reglas de `params` y de `revalidate`.

## Uso de IA

- **Herramienta:** Claude Code (Claude, de Anthropic) como agente de código en la terminal, en modo agente.
- **Qué partes:** el agente generó el proyecto (estructura de rutas, API, componentes, tests y el borrador de este README). Yo le marqué el alcance y la continuidad con las misiones anteriores, revisé lo que hizo y lo probé en el navegador.
- **Prompts reales:**
  - "Vale, vamos a hacer la última entrega de web, ¿no? (...) la que ya lleva el testing."
  - "No, tú dale. (...) hazla toda la práctica básicamente entera y después me haces un resumen de lo que has hecho y lo abro y veo qué se puede cambiar."
- **Instrucciones que le di:** ceñirse al enunciado y al temario de la U6 y la U7 (nada fuera de ahí), código e identificadores en inglés y comentarios en castellano, y commits por fases en vez de un volcado final.
- **Dónde se equivocó y cómo se detectó:**
  - Dejó `cacheComponents: true`, que trae por defecto `create-next-app` 16.5. Se vio comparándolo con el aviso del tema 6 antes de escribir código.
  - Con `z.coerce.number()`, un año vacío del formulario se convertía en `0` y pasaba la validación (`Number("") === 0`). Se detectó al probar el `POST` con campos vacíos y se arregló con un `preprocess`; hay un test que lo cubre.
  - El título sin letras ni números (slug vacío), descrito arriba en el test de regresión.
  - Con el formulario vacío, el mensaje era "mínimo 2 caracteres" en vez de "Falta el autor". Lo destapó el test de RTL.
  - El buscador hacía un `router.replace` nada más montarse, una petición al servidor inútil. Se arregló guardando en un `useRef` la última URL pedida.
  - En `error.tsx` el temario usa `reset()`, pero en Next 16.3+ la forma recomendada es `retry()`. Se comprobó en la documentación que trae `node_modules/next/dist/docs` (lo pide el `AGENTS.md` del proyecto).
- **Cómo se verificó:** `npm run build` sin errores ni avisos de ESLint, `tsc` sin errores, los 30 tests en verde y `curl` contra `next start` para cada código de estado del API (200, 201, 204, 400, 403, 404, 409), más `/libros/no-existe` → 404. También se probó la ficha sin salida a internet: OpenLibrary falla y aparece el `error.tsx`.

## Autopsia

1. **Las páginas leen el catálogo directamente (`lib/catalog.ts`) y no hacen `fetch` a mi propio `/api/libros`.** Descarté que los Server Components llamaran al API por HTTP: sería un salto de red de más dentro del mismo servidor, haría falta una URL absoluta (`http://localhost:3000/...`, distinta en Vercel) y el `next build` fallaría al prerenderizar la portada, porque en ese momento no hay ningún servidor escuchando. El API queda para lo que pide el tema: el cliente y terceros. Lo discutible es que hay dos caminos a los mismos datos; la lógica de filtrar es la misma función en los dos para que no se separen.
2. **Los datos viven en memoria, en `globalThis`, y no en una base de datos ni en un fichero.** Va en `globalThis` y no en un `const` del módulo porque Next empaqueta por separado páginas y Route Handlers, y cada uno tendría su copia. Lo discutible: es efímero. Al reiniciar el servidor se pierden las donaciones, y en Vercel cada instancia tiene su propia memoria, así que un libro donado puede no verse desde otra. Descarté escribir en `books.json` (en Vercel el disco es de solo lectura) y descarté una base de datos real porque queda fuera del temario. Para esta misión basta; en un producto real sería lo primero que cambiaría.
