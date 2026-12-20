# Respuestas tal cual

Cada prompt se mando en una conversacion nueva, sin contexto, y la respuesta se copio sin retocar.

- `prompt-1.html`: respuesta al prompt 1 (el vago). Ademas del codigo, el modelo explico el hover, dijo que el boton tenia `focus-visible` y la imagen `alt`, y que `w-full max-w-sm` la hace responsive. Ofrecio otras variantes (horizontal, con precio, glassmorphism o en React).
- `prompt-2.html`: respuesta al prompt 2 (el estructurado). Explico `w-full` / `md:max-w-xs` (= 20rem) y avisó de que el CDN y las fotos de picsum son solo para probar.
- `../src/versions/Card3.jsx`: respuesta al prompt 3 (el de sistema), solo el componente, como pedia.
- `../src/versions/Card4.jsx`: respuesta al prompt 4 (el mio), ver el README principal.

Los dos HTML cargan Tailwind por CDN (v3): se abren con doble clic y necesitan internet. Para verlas al lado de la 3 y la 4 en el mismo proyecto, `src/versions/Card1.jsx` y `Card2.jsx` son el mismo marcado pasado a JSX de forma mecanica (`class` → `className`, etiquetas cerradas, sin `<body>`): ninguna clase cambia.
