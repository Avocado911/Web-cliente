# Calentamientos (nivel 1)

## 1.1 Rutas y Link · `/mision`, `/bitacora`
- `src/app/layout.tsx`: barra con tres `<Link>` (Inicio, Misión, Bitácora) con Tailwind. Vive en el layout raíz y por eso sale en todas las páginas.
- `src/app/mision/page.tsx` y `src/app/bitacora/page.tsx`: la carpeta da la URL.
- [x] Las tres rutas responden y la navegación no recarga (`Link` navega en el cliente).
- [x] La barra sale en todas las páginas: está en el layout raíz.

## 1.2 Layout anidado · `/labs`
- `src/app/labs/layout.tsx`: `<aside>` con enlaces a los dos experimentos y `<section>` para `children`.
- [x] La barra lateral solo aparece en `/labs/*`, nunca en `/mision`.
- [x] Al cambiar de experimento no parpadea: el layout no se vuelve a montar, solo cambia la hoja.

## 1.3 Ruta dinámica · `/invitado/[nombre]`
- `/invitado/ada` muestra «Bienvenida a la base, ada 🛰️».
- [x] Sin el `await`, `nombre` no existe en una promesa: TypeScript da error de tipo (la propiedad no existe en `Promise<...>`) y en Next 16 el acceso síncrono ya no funciona.
- [x] Reto: primera letra en mayúscula solo con TypeScript (`charAt(0).toUpperCase() + slice(1)`), mostrada en una segunda línea.
- Además se decodifica la URL con `decodeURIComponent` por si llegan acentos o espacios.

## 1.4 `loading.tsx` · `/archivo`
- La página espera 2 s (`await new Promise(...)`) y `loading.tsx` pinta un esqueleto con `animate-pulse` y rectángulos `bg-gray-200 rounded`.
- `export const dynamic = "force-dynamic"`: sin esto Next prerenderiza la página en el build y la espera nunca se ve.
- [x] Se ve el esqueleto ~2 s y luego el contenido.
- [x] El resto de rutas sigue instantáneo: el `loading.tsx` solo envuelve a `/archivo`.
