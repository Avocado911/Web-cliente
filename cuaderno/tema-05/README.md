# Cuaderno 5 · Tailwind CSS v4

Un único proyecto para todo el cuaderno: cada ejercicio en su carpeta dentro de `src/` (así lo pide la presentación de la unidad). `App.jsx` deja elegir cuál se ve. Tailwind v4 con `@tailwindcss/vite`, sin `tailwind.config.js`; configuración en `src/index.css` (`@custom-variant dark` y `@theme`).

```bash
npm install
npm run dev
npm run build
npm run lint
npm run format   # prettier + prettier-plugin-tailwindcss
```

| Nivel | Ejercicio | Carpeta |
|---|---|---|
| 1 (sin IA) | 1.1 El botón de la captura | `src/nivel-1/1-1-boton-captura` |
| 1 (sin IA) | 1.2 Traductor humano de Tailwind | `src/nivel-1/1-2-traductor` |
| 1 (sin IA) | 1.3 La tarjeta en guerra consigo misma | `src/nivel-1/1-3-tarjeta-rota` |
| 1 (sin IA) | 1.4 Alerta con tres humores | `src/nivel-1/1-4-alerta` |
| 2 (IA como pair) | Misión 1 · La landing de «Lumen» | `src/misiones/lumen` |
| 2 (IA como pair) | Misión 2 · La galería de «DevFolio» | `src/misiones/devfolio` |
| 2 (IA como pair) | Misión 3 · «Aurora UI» | `src/misiones/aurora` |
| 3 (IA libre) | Reto jefe · «PulseBoard» | `src/reto` |

Piezas compartidas: `src/theme.js` (hook `useTheme`: alterna `dark` en `<html>` y lo guarda en `localStorage`) y `src/index.css` (tokens `@theme` de Aurora UI y PulseBoard).

Logros: 🧹 Pulcritud (todo el código formateado con `prettier-plugin-tailwindcss`), 🌗 Señor de la noche (modo oscuro en todos los bloques).
