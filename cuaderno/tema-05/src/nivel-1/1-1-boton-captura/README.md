# 1.1 · El botón de la captura (nivel 1, sin IA)

Reproduce esta descripción sin escribir una línea de CSS propio:

«Botón con fondo violeta intenso, texto blanco en seminegrita, esquinas bien redondeadas, padding generoso en horizontal y moderado en vertical, con una sombra suave. Al pasar el ratón el violeta se oscurece un poco y la sombra crece, con una transición suave. Al recibir foco con el teclado muestra un anillo violeta claro separado del borde.»

Pista: `bg-violet-*`, `hover:`, `focus-visible:ring-*`, `ring-offset-*`, `transition`, `shadow-*`. Con Tab, ¿se ve también el contorno azul del navegador? Falta `focus-visible:outline-hidden`. ¿Y la mano al pasar el ratón? En la v4, `cursor-pointer`.

## Solución

`bg-violet-700 text-white font-semibold rounded-xl px-6 py-2.5 shadow-md hover:bg-violet-800 hover:shadow-lg transition focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:outline-hidden cursor-pointer`.
