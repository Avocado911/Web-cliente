# 🔮 Biblioteca Arcana · Next.js

**Alfredo Muñoz Ortiz** · Web Development I, the Client · U-tad 2026-27

Misión M6 de la WebI Arena: "Boss Final: Next.js". Servidor y cliente, unidos por fin.

**En producción (Vercel):** https://web-cliente-flax.vercel.app

La Biblioteca Arcana de la [M2](../mision-02), la [M3](../mision-03) y la [M4](../mision-04) cierra la saga en **Next.js 16 con App Router**. Es un catálogo de 15 libros repartidos en cinco estanterías. Se puede buscar, ordenar, abrir la ficha de cada libro (con datos de OpenLibrary pedidos desde el servidor), guardar libros en una estantería personal y donar libros nuevos a través de un **API propio** (`/api/libros`). Los tests (Vitest y React Testing Library) son el extra de la U7.

## Despliegue

Desplegada en **Vercel**: https://web-cliente-flax.vercel.app . El proyecto de Vercel apunta al repo Web-cliente con *Root Directory* `arena/mision-06`, así que solo construye esta misión, y cada push a `main` vuelve a desplegar. No hace falta configurar nada más: Vercel detecta Next.js y no hay variables de entorno. Comprobado en producción: `/libros/no-existe` da 404, el `PATCH` a un libro del fondo da 403 y `?slugs=Dune` da 400. Las donaciones viven en la memoria de cada instancia (ver la Autopsia, punto 2), y la app lo avisa.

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
├── global-error.tsx           si falla el propio layout raíz (lleva su <html> y <body>)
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
    └── [slug]/route.ts        GET (un libro) · PATCH (corregir uno donado) · DELETE (retirar)
```

`(listado)` es un grupo de rutas: no añade nada a la URL, pero deja el `loading.tsx` del catálogo fuera de `/libros/[slug]`. Si estuviera en `libros/`, una ficha que no existe empezaría a enviarse con estado 200 y el esqueleto antes de saberse que es un 404 (la trampa del tema 6). Comprobado: `/libros/no-existe` responde **404** con `noindex`.

La ficha no tiene `loading.tsx` propio a propósito: volvería a abrir la misma trampa (un `loading.tsx` envuelve la página en un `<Suspense>`, la respuesta sale con 200 y el `notFound()` llega tarde). Lo único lento de la ficha es OpenLibrary, y ya tiene su `<Suspense>` con su propio aviso de carga.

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

`lib/favorites.ts` (el hook `useFavorites`) no lleva `'use client'`: no es un componente sino un módulo que solo importan componentes que ya son de cliente, y la frontera se marca en ellos. Para que eso no dependa de acordarse, el módulo empieza con `import "client-only"`: si algún Server Component lo importa, `next build` falla con «You're importing a component that imports client-only…» en vez de reventar en tiempo de ejecución al llamar a `useState` o a `localStorage`. Comprobado importándolo a propósito desde `donar/page.tsx`. `BookCard` es de servidor en el catálogo, pero dentro de `MyShelf` se ejecuta en el cliente, porque todo lo que importa un `'use client'` pasa a ser cliente. Puede hacerlo porque no usa nada exclusivo del servidor.

Lo que cruza la frontera son datos serializables: un `slug` (string) o un `Book` (objeto plano), nunca funciones. El esquema de Zod (`lib/schema.ts`) se importa en los dos lados: el formulario lo usa para avisar antes y el `POST` para decidir de verdad.

## API propio

| Método y ruta | Respuestas |
|---|---|
| `GET /api/libros?q=&estanteria=&orden=` | **200** `{ total, books }` |
| `GET /api/libros?slugs=dune,solaris` | **200** solo los que existen (la estantería personal los pide de una vez) · **400** si pasan de 50 o alguno no tiene forma de slug (`Dune`, `../etc`) |
| `POST /api/libros` | **201** libro creado con cabecera `Location` · **400** si el cuerpo no es JSON o los datos no valen (con el error de cada campo) · **409** si ya hay un libro con ese título |
| `GET /api/libros/[slug]` | **200** libro · **404** |
| `PATCH /api/libros/[slug]` | **200** libro cambiado · **400** si el cuerpo no es JSON, viene vacío, un campo no vale o se intenta cambiar el título · **403** fondo original · **404** |
| `DELETE /api/libros/[slug]` | **204** sin cuerpo · **403** si es del fondo original · **404** |

`PATCH` y no `PUT`: solo llegan los campos que cambian. Reutiliza el esquema de Zod del `POST` (`bookInputSchema.omit({ title }).partial().strict()`), así que las reglas son las mismas. El título no se puede cambiar porque de él sale el slug: cambiarlo rompería los enlaces y las estanterías guardadas con el slug viejo. Con `strict()`, un campo de más es un 400 y no se ignora en silencio.

Lo consumen la propia app (`DonationForm` con POST, `MyShelf` con GET y `DeleteBookButton` con DELETE) y cualquiera con `curl` (el `PATCH`, de momento, solo desde fuera). Tras un POST, un PATCH o un DELETE se llama a `revalidatePath("/", "layout")` para que la portada estática y los contadores del menú se vuelvan a generar.

## Datos y errores

- **Fetch en servidor:** `WorkDetails` es un Server Component `async` que pide la obra a OpenLibrary con `next: { revalidate: 86400 }` (ISR: una ficha casi nunca cambia) y un tiempo máximo de 5 s (`AbortSignal.timeout`). El navegador nunca habla con OpenLibrary, salvo para las imágenes de portada.
- **Streaming:** la ficha sale enseguida y el bloque de OpenLibrary llega después, dentro de `<Suspense>`.
- **Errores:** si OpenLibrary devuelve 404, la ficha sale sin el bloque extra; si falla de otra forma (caída, 5xx, sin red o más de 5 s sin responder), el error sube a `libros/[slug]/error.tsx`, que ofrece `retry()`. En Next 16.3+ `retry()` vuelve a pedir el segmento al servidor; `reset()` solo repintaría lo que ya había.
- **Not found:** la ficha llama a `notFound()` y se pinta su `not-found.tsx` con estado 404; `generateMetadata` solo pone el título «Libro no encontrado». Hay además un `not-found.tsx` global para cualquier URL.
- **Parámetros de la URL:** `searchParams` se trata como lo que es, `string | string[] | undefined`: con `?q=a&q=b` se usa el primero y un `?orden=` desconocido pasa a «título». Antes, un parámetro repetido tiraba la página con un 500.

## Tests (extra U7)

`npm run test:run`: 55 tests en 9 ficheros, todos en verde.

- `lib/filter.test.ts`: búsqueda sin tildes ni mayúsculas, solo espacios, estantería inventada (se ignora en vez de vaciar la lista), orden, y que la función no muta el array que recibe.
- `lib/schema.test.ts`: casos límite del esquema: año vacío («Falta el año», no el año 0), año actual frente al siguiente, páginas 0 o con decimales, textos que `Number()` sí convertiría (`"0x10"`, `"1e3"`) y título de solo espacios.
- `app/api/libros/route.test.ts`: los handlers se llaman directamente con un `Request` y se comprueba cada código de estado de la tabla de arriba, más `?slugs=`. Solo se simula `revalidatePath`, que necesita el servidor de Next (es una frontera, no la lógica que se prueba). No dependen de qué libros traiga `books.json`.
- `components/DonationForm.test.tsx` (RTL, jsdom): con el formulario vacío no se llama al API, se pinta el 409 del servidor, el 201 navega a la ficha nueva y llegan números al API, y un fallo de red no borra lo escrito. Se busca por etiqueta y rol, sin `data-testid`.
- `components/SearchBox.test.tsx` (RTL y timers falsos): al montarse no pide nada, el *debounce* hace una sola petición, y si la URL cambia por fuera el input se pone al día sin pedir otra página.
- `lib/favorites.test.ts`: `localStorage` con basura (JSON roto, un objeto, un array con números) no rompe la estantería.
- `lib/catalog.test.ts`: el almacén por separado del API: `getAllBooks` da una copia, el duplicado con otras tildes, el fondo protegido al retirar y al cambiar, y `resetCatalog`.
- `lib/query.test.ts`: la URL del buscador sale limpia (sin `?` vacío ni el orden por defecto) y codificada, y `firstParam` con claves repetidas.
- `components/MyShelf.test.tsx` (RTL): sin favoritos no llama al API; un libro que el API ya no devuelve se avisa y se puede quitar; **si los favoritos cambian a media carga, la respuesta vieja se descarta aunque llegue la última** (las dos respuestas se resuelven a mano en orden inverso), y un 500 se enseña como error. Comprobado que el test de la respuesta vieja falla si se quita la cancelación del `useEffect`.
- En `route.test.ts`, además, el `PATCH` (200, 400, 403, 404) y el 400 de `?slugs=` (justo en el límite de 50 vale, uno más no).

**Tests de regresión** (primero el test en rojo, después el arreglo):
1. Un título como `¡¿!?` pasaba la validación (más de 2 caracteres), pero su slug quedaba vacío y el libro acababa en `/libros/`. Se arregló con un `refine`.
2. Con `z.coerce.number()`, un `POST` con `"year": null`, `false` o `[]` guardaba el libro con año 0, porque `Number(null) === 0`. Se arregló cambiando `coerce` por una conversión explícita que solo acepta números y textos numéricos.

## Decisiones

- **Filtrar en el servidor con `searchParams`** y no en el cliente con `useState`. La URL se puede compartir y recargar (`/libros?estanteria=gotico&q=drac`), al navegador llega la lista ya filtrada y la misma función `filterBooks` sirve a la página y al `GET` del API.
- **Sin librería de formularios:** a diferencia de la M4, aquí el formulario tiene seis campos y una sola petición. Con `useState` y el esquema de Zod se ve mejor qué pasa en cada código de estado.
- **Portadas con `<img>`** y no con `next/image`, que queda fuera del temario de la U6.
- **Sin `generateStaticParams` en `/libros/[slug]`.** Lo probé para generar en el build las 15 fichas del fondo, pero eso hace que el build dependa de OpenLibrary: sin red, `next build` falla con «Error occurred prerendering page "/libros/el-hobbit"» y no se puede desplegar. Preferí que la ficha se pinte bajo demanda y que la caché esté en el `fetch` (`revalidate` de un día): el resultado es casi igual de rápido y un servicio externo no puede bloquear un despliegue.
- `create-next-app` activa **Cache Components** por defecto en la 16.5. Lo quité de `next.config.ts`, como avisa el tema 6, porque cambia las reglas de `params` y de `revalidate`.
- **Biblioteca de demostración, dicho en la propia app.** `/donar` avisa de que las donaciones viven en la memoria del servidor (se pierden al reiniciarlo y, en Vercel, cada instancia tiene su copia) y la ficha de un libro donado lo marca como «(demo)». Ver la Autopsia, punto 2.
- **Límites asumidos:** el `DELETE` no pide autenticación (cualquiera puede retirar un libro donado, nunca uno del fondo) y el `POST` no tiene límite de peticiones. El temario no incluye autenticación; en un producto real serían lo primero junto con la base de datos.

## Uso de IA

- **Herramienta:** Claude Code (Claude, de Anthropic) como agente de código en la terminal.
- **Qué partes:** el agente generó el código (rutas, API, componentes, tests) y el borrador de este README. Yo marqué el alcance, organicé la revisión y decidí qué se cambiaba.
- **Prompts reales:**
  - "No, tú dale. (...) hazla toda la práctica básicamente entera y después me haces un resumen de lo que has hecho y lo abro y veo qué se puede cambiar."
  - "Pon a una gente a revisar el código (...) para que no tenga tu sesgo. Dale contexto el justo y que lo revise todo (...) así como lo hace el profe."
- **Instrucciones que le di:** ceñirse al enunciado y al temario de la U6 y la U7, seguir con la Biblioteca Arcana de las misiones anteriores, código en inglés y comentarios en castellano, y commits por fases.
- **Cómo lo supervisé:** cuando el agente dio la app por terminada, pedí que la revisara **un segundo agente sin el contexto del primero**. Solo recibió el enunciado, la rúbrica y el temario, para que no diera por bueno lo que el primero ya creía resuelto. Su informe encontró fallos que el primero había pasado por alto. También pregunté por qué Next 16 y no otra versión (es la última y la que pide el enunciado) y qué era el indicador de las Dev Tools (solo existe en `npm run dev`).
- **Qué hice yo:** revisé el código para comprobar que estuviera bien, ejecuté las pruebas y, con el informe del revisor delante, decidí qué cambiar en lo que no me parecía bien.
- **Dónde se equivocó el agente y cómo se detectó:**
  - Dejó `cacheComponents: true`, que trae por defecto `create-next-app` 16.5. Se vio comparándolo con el aviso del tema 6.
  - Su primer arreglo del año 0 solo cubría el texto vacío del formulario. El revisor comprobó que por el API `null`, `false` o `[]` seguían colando. Ahora es la regresión 2.
  - Un parámetro repetido en la URL (`/libros?q=a&q=b`) daba un 500: el tipo de `searchParams` estaba mal declarado. Lo detectó el revisor.
  - El buscador se desincronizaba de la URL con el botón atrás o con el menú de estanterías: el estado se inicializaba una sola vez a partir de las props. Lo detectó el revisor y ahora hay un test que lo cubre.
  - El README decía que `generateMetadata` llamaba a `notFound()`, y no era así. Lo detectó el revisor.
  - El formulario decía «Sin conexión» cuando el servidor daba un 500 sin JSON. El `fetch` a OpenLibrary no tenía tiempo límite. Faltaba `global-error.tsx`. Los tres los detectó el revisor.
  - El título sin letras (regresión 1) y el mensaje «mínimo 2 caracteres» para un campo vacío salieron al escribir los tests.
  - En `error.tsx` el temario usa `reset()`, pero en Next 16.3+ la forma recomendada es `retry()`. Se comprobó en la documentación que trae `node_modules/next/dist/docs`.
- **Segunda vuelta, con el feedback de la Arena (97):** apliqué los puntos de mejora uno a uno: `client-only` en el hook, validación de `?slugs=`, `PATCH`, aviso de demo en la interfaz y los tests que faltaban (`catalog`, `query`, `MyShelf`). No añadí `loading.tsx` a la ficha ni `generateStaticParams` porque los dos reabren problemas ya explicados (el 200 del esqueleto y el build atado a OpenLibrary).
- **Cómo se verificó:** `npm run build` sin errores, `tsc` y ESLint limpios, los 55 tests en verde y `curl` contra `next start` para cada código de estado del API (200, 201, 204, 400, 403, 404, 409, también los del `PATCH`) y para los casos del revisor (`?q=a&q=b`, `?orden=xxx`, `"year": null`).

## Autopsia

1. **Las páginas leen el catálogo directamente (`lib/catalog.ts`) y no hacen `fetch` a mi propio `/api/libros`.** Descarté que los Server Components llamaran al API por HTTP: sería un salto de red de más dentro del mismo servidor, haría falta una URL absoluta (`http://localhost:3000/...`, distinta en Vercel) y el `next build` fallaría al prerenderizar la portada, porque en ese momento no hay ningún servidor escuchando. El API queda para lo que pide el tema: el cliente y terceros. Lo discutible es que hay dos caminos a los mismos datos; la lógica de filtrar es la misma función en los dos para que no se separen.
2. **Los datos viven en memoria, en `globalThis`, y no en una base de datos ni en un fichero.** Va en `globalThis` y no en un `const` del módulo porque Next empaqueta por separado páginas y Route Handlers, y cada uno tendría su copia. Lo discutible: es efímero. Al reiniciar el servidor se pierden las donaciones, y en Vercel cada instancia tiene su propia memoria, así que un libro donado puede no verse desde otra. Descarté escribir en `books.json` (en Vercel el disco es de solo lectura) y descarté una base de datos real porque queda fuera del temario. Para esta misión basta; en un producto real sería lo primero que cambiaría.
