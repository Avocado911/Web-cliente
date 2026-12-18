# 1.3 · La tarjeta en guerra consigo misma (nivel 1, sin IA)

Esta tarjeta tiene clases en conflicto, valores arbitrarios innecesarios y decisiones que rompen el sistema de diseño. Arréglala y explica cada cambio en un comentario.

```jsx
<article className="block flex w-[303px] max-w-sm p-2 p-6 text-left text-center rounded-lg rounded-[13px] bg-white shadow-md m-[17px]">
  <h2 className="text-xl text-[19px] font-bold font-light">Oferta especial</h2>
  <p className="mt-[9px] text-gray-600">Solo hoy, envío gratis.</p>
</article>
```

Para el comentario final: cuando dos utilidades chocan en el mismo elemento, ¿quién «gana»? ¿Por qué la respuesta correcta es «no se sabe con certeza»? ¿Qué herramienta de la unidad lo resuelve cuando las clases vienen por props?

## Solución

`TarjetaRota.jsx` contiene el arreglo con un comentario por cada cambio y la respuesta: gana la regla que esté más abajo en el CSS generado, no la última clase escrita; lo resuelve `tailwind-merge` (vía `cn()`).
