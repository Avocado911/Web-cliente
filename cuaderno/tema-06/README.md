# Cuaderno 6 · Next.js 16 (App Router)

Un único proyecto Next.js 16 + TypeScript + Tailwind v4 para todo el cuaderno: cada calentamiento, misión y el reto es una ruta. La página de inicio (`/`) enlaza a todas. Autor: Alfredo Muñoz Ortiz.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

| Nivel | Ejercicio | Ruta | Código |
|---|---|---|---|
| 1 (sin IA) | 1.1 Rutas y Link | `/mision`, `/bitacora` | `src/app/layout.tsx` (barra), `src/app/mision`, `src/app/bitacora` |
| 1 (sin IA) | 1.2 Layout anidado | `/labs/colores`, `/labs/tipografia` | `src/app/labs/layout.tsx` |
| 1 (sin IA) | 1.3 Ruta dinámica con `await params` | `/invitado/[nombre]` | `src/app/invitado/[nombre]/page.tsx` |
| 1 (sin IA) | 1.4 `loading.tsx` | `/archivo` | `src/app/archivo/` |
| 2 (IA como pair) | Misión 1 · Operación Portfolio | `/portfolio`, `/portfolio/proyectos`, `/portfolio/proyectos/[slug]`, `/portfolio/contacto` | `src/app/portfolio/`, `src/lib/proyectos.ts`, `src/components/EnlaceActivo.tsx` |
| 2 (IA como pair) | Misión 2 · El bazar galáctico | `/bazar`, `/bazar?q=laptop`, `/bazar/[id]` | `src/app/bazar/`, `src/lib/bazar.ts`, `src/components/OfertaDelDia.tsx` |
| 2 (IA como pair) | Misión 3 · El libro de visitas | `/visitas`, `/api/visitas` | `src/app/visitas/`, `src/app/api/visitas/route.ts`, `src/lib/visitas.ts` |
| 3 (IA libre) | Reto jefe · La Gaceta | `/gaceta`, `/gaceta/[id]` | `src/app/gaceta/`, `src/lib/gaceta.ts`, `src/components/Comentarios.tsx` |

Los criterios de aceptación y la explicación pieza por pieza están en `notas/`:

- `notas/1-calentamientos.md`
- `notas/2-mision-portfolio.md`
- `notas/3-mision-bazar.md`
- `notas/4-mision-visitas.md`
- `notas/5-reto-gaceta.md` (incluye la autoevaluación con la rúbrica)

## Frontera servidor/cliente

Todo es Server Component salvo tres ficheros con `'use client'`, cada uno en una hoja y justificado:

| Fichero | Por qué es cliente |
|---|---|
| `src/components/EnlaceActivo.tsx` | `usePathname()` para resaltar el enlace activo (Misión 1: es el único cliente de esa misión) |
| `src/components/FormularioVisita.tsx` | `useActionState`, `useFormStatus` y el contador de caracteres (Misión 3) |
| `src/components/Comentarios.tsx` | `useActionState` y `useFormStatus` del formulario de comentarios (La Gaceta) |

`params` y `searchParams` se esperan siempre con `await`. Los datos en memoria (visitas y comentarios) viven en `globalThis` y se vacían al reiniciar el servidor.

## Despliegue de La Gaceta

**En producción:** https://web1-gaceta.vercel.app (La Gaceta en `/gaceta`; el resto del cuaderno, en sus rutas).

Proyecto de Vercel `web1-gaceta` sobre este repositorio, con *Root Directory* `cuaderno/tema-06`: cada `git push` a `main` vuelve a desplegar (lo que pide la rúbrica para la 🥇). Comprobado en producción (2026-12-20): todas las rutas del cuaderno dan 200, `/gaceta/1` abre el artículo con su título y `/gaceta/9999` da 404.

Limitación conocida: en serverless (Vercel) los comentarios en memoria pueden desaparecer entre peticiones, porque cada instancia tiene su propia memoria. No hay secretos ni variables de entorno en este proyecto.

## Nota sobre la actividad A3

La actividad de aula A3 «La frontera rota» (`ejercicios/discernment/A3-frontera-rota/`) no forma parte de este proyecto.
