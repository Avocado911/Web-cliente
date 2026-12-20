# Actividad A3 · «La frontera rota»

U6 · 50 min · individual o parejas · prepara la misión M6. Autor: Alfredo Muñoz Ortiz.

Una mini-tienda Next.js 16 «generada por una IA». Compila y el listado se ve, pero comete los cuatro pecados típicos de la generación automática que vigila el criterio «Server vs Client» de la rúbrica. Para cada uno hay que localizarlo, explicar por qué la app «funciona» igualmente, explicar el coste real y arreglarlo con los patrones de la U6.

**Sobre el código de partida.** La diapositiva da la ruta `ejercicios/discernment/A3-frontera-rota/`, pero el profesor no ha publicado el repositorio (en su GitHub solo está el de la A1). He reconstruido la tienda a partir del enunciado: tres ficheros (`layout.tsx`, `page.tsx` y `producto/[id]/page.tsx`) con un pecado de cada tipo. Los datos vienen de `dummyjson.com`, que no pide clave: la clave es inventada (con un formato que no imita a ningún proveedor real, para que el escaneo de secretos de GitHub no la bloquee), pero se trata como si fuera real.

```bash
npm install
npm run original      # la tienda con los pecados, en http://localhost:3001
cp corregido/.env.example corregido/.env.local   # y poner la clave
npm run dev           # la tienda arreglada, en http://localhost:3000
npm run build         # build de produccion de la arreglada
```

- `original/app/`: la tienda tal como la «entregó la IA».
- `corregido/app/` y `corregido/lib/products.ts`: los arreglos.

## Los cuatro pecados

### 🔓 1 · La clave del API viaja al navegador (seguridad)

- **Dónde:** `original/app/page.tsx:7`, `const API_KEY = 'nebulashop-demo-key-...'`, dentro de un fichero que empieza por `'use client'` (línea 1).
- **Por qué «funciona»:** la petición sale del navegador con la cabecera `Authorization` y el proveedor responde. Visualmente no pasa nada.
- **Coste real:** todo lo que importa un Client Component acaba en el bundle de JavaScript que descarga cualquier visitante. Comprobado: con la tienda en marcha, la clave aparece en el chunk `original_app_page_tsx_....js`. En DevTools se ve en **Sources** buscando `nebulashop-demo-key` y en **Network**, en la cabecera `Authorization` de la petición a `dummyjson.com`. Cualquiera puede copiarla y gastar la cuota de la tienda o leer datos que no son suyos. Rotar la clave no basta mientras el código siga igual.
- **Arreglo:** la clave va en `.env.local` como `STORE_API_KEY` (sin el prefijo `NEXT_PUBLIC_`, que es el que hace que Next la incruste en el cliente) y solo la lee `corregido/lib/products.ts`, que importan Server Components. Comprobado: después, `grep -r` del valor de la clave en `corregido/.next/static` (todo lo que se sirve al navegador) da 0 ficheros y el HTML tampoco la contiene.

### 🐢 2 · `'use client'` en el layout raíz (degrada toda la aplicación)

- **Dónde:** `original/app/layout.tsx:1`. La única razón es el `useState` del menú (línea 8).
- **Por qué «funciona»:** la página se ve exactamente igual y el menú abre y cierra.
- **Coste real:** el layout envuelve todas las rutas, así que su código y todo lo que importe se envía y se hidrata en todas las páginas. Cualquier cosa que se añada al layout después (cabecera, pie, carrito…) también acabará en el navegador. Además, un Client Component no puede exportar `metadata`: por eso la IA escribió un `<title>` fijo a mano en `<head>` y todas las páginas se llaman «NebulaShop» (malo para el SEO y para quien tiene diez pestañas abiertas). Las páginas hijas siguen siendo de servidor porque llegan como `children`, pero el patrón invita a que todo lo nuevo nazca en el cliente.
- **Arreglo:** el layout vuelve a ser Server Component y exporta `metadata` con `title.template` (`'%s | NebulaShop'`). El menú no necesita JavaScript: `<details>`/`<summary>` abre y cierra de forma nativa. Así no queda ningún `'use client'`.

### 💥 3 · `params.id` sin `await` (rompe la ficha en Next.js 16)

- **Dónde:** `original/app/producto/[id]/page.tsx:2` (el tipo `params: { id: string }`) y `:6` (`params.id`).
- **Por qué revienta justo esta:** desde Next 15, `params` es una Promise. En Next 15 todavía se podía leer de forma síncrona con un aviso de compatibilidad; Next 16 lo quitó. Comprobado: `/producto/1` da **500** y el servidor lo dice: *Route "/producto/[id]" used `params.id`. `params` is a Promise and must be unwrapped with `await` or `React.use()`*. El `next build` pasa sin errores (el tipo que escribió la IA no lo para nadie), así que el fallo solo aparece cuando un usuario abre una ficha. La IA lo genera porque se entrenó con años de código de Next 13-14, cuando esto era correcto.
- **Coste real:** ninguna ficha de producto funciona, es decir, no se puede comprar nada. Además, aunque `params` funcionara, un id inexistente reventaría en `product.images[0]` con un 500 en lugar de un 404.
- **Arreglo:** `params: Promise<{ id: string }>` y `const { id } = await params`. Si `getProduct` no encuentra el producto, `notFound()` muestra `not-found.tsx` con un 404. Añadí `generateMetadata` para que cada ficha tenga su título. Comprobado: `/producto/1` → 200 con el título «Essence Mascara Lash Princess | NebulaShop»; `/producto/99999` y `/producto/abc` → 404.

### 🕰️ 4 · La home pide los datos en un `useEffect` (una SPA de 2022)

- **Dónde:** `original/app/page.tsx:1` (`'use client'`), `:18` (estado `loading`) y `:20-29` (`useEffect` + `fetch`).
- **Por qué «funciona»:** tras un parpadeo de «Cargando productos...», el listado aparece.
- **Coste real:** comprobado, el HTML que sirve el servidor tiene «Cargando productos...» y **0 productos**. Un buscador o una vista previa al compartir el enlace no ve el catálogo; quien tiene una conexión lenta mira una pantalla vacía hasta que se descarga el JavaScript, se ejecuta, sale la petición y vuelve la respuesta (una cascada de peticiones). Y cada visitante hace su propia petición al proveedor, sin ninguna caché. Es justo lo que Next resuelve gratis con los Server Components.
- **Arreglo:** `HomePage` es un Server Component `async` que hace `await getProducts()`. La petición se cachea una hora (`next: { revalidate: 3600 }`, ISR), así que la home sale prerenderizada en el build (`○ /  Revalidate 1h`). Comprobado: el HTML ya trae las 12 tarjetas y no queda ningún «Cargando».

## Bundle antes y después (home, `next build` + `next start`)

| | Original | Corregida |
|---|---|---|
| Productos en el HTML | 0 («Cargando productos...») | 12 |
| Chunks JS que carga la home | 8 | 7 |
| Chunk de la página (fetch + clave) | Sí (`original_app_page_tsx_...js`) | No existe |
| Clave en lo que se sirve al navegador | 1 fichero | 0 ficheros |
| `<title>` de la ficha | «NebulaShop» fijo (y la ficha da 500) | «{producto} \| NebulaShop» |

Los bytes totales apenas cambian (≈ 581 KB → 579 KB sin comprimir) porque casi todo es el runtime de React y Next, que se carga igual para la navegación con `<Link>`. Lo importante es lo que desaparece: el chunk de la página con el `fetch` y la clave. La home ya no manda al cliente ningún JavaScript de datos.

## ¿Queda algún `'use client'`?

Ninguno. El único estado de la tienda era el del menú, y `<details>` lo resuelve sin JavaScript. Si mañana hiciera falta un botón «Añadir al carrito» con estado, iría en un componente hoja propio (`AddToCartButton.tsx` con `'use client'`) dentro de la ficha, que seguiría siendo de servidor.

## Para pensar: ¿por qué una IA genera este código en 2026?

Porque aprende de lo que más abunda: miles de tutoriales de React como SPA (`useEffect` + `fetch`) y de Next 12-14 (`params` síncrono, `'use client'` puesto «por si acaso» cuando algo falla). No sabe qué versión usa el proyecto ni dónde está la frontera servidor/cliente si nadie se lo dice. La frase que añadiría al prompt (y que usaré en la M6):

> «Proyecto Next.js 16 con App Router: todo es Server Component salvo las hojas interactivas, que llevan `'use client'` y se justifican; los datos se piden en el servidor con `async`/`await`, nunca en `useEffect`; `params` y `searchParams` son Promises y se esperan con `await`; los secretos solo en `process.env` sin `NEXT_PUBLIC_` y leídos desde código de servidor.»
