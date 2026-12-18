# Ejercicio 11 · XSS y donde vive el token

Crea un componente `Bio` que reciba un texto "del usuario" con HTML dentro (`<img src=x onerror="alert(1)">`). Comprueba que interpolado con JSX se pinta como texto inofensivo; anade una variante con `dangerouslySetInnerHTML` y observa la diferencia; arreglala saneando con DOMPurify. Termina escribiendo en el README dos frases: donde guardarias el token de sesion de tu aplicacion y por que.

Solucion: `Ejercicio11.jsx` con tres variantes: `BioSegura` (JSX escapa, se ve el texto literal), `BioVulnerable` (`dangerouslySetInnerHTML`: la imagen falla y se ejecuta el `onerror`, por eso solo se monta al pulsar el boton) y `BioSaneada` (`DOMPurify.sanitize` elimina el `onerror`).

## Donde guardaria el token de sesion

Lo guardaria en una cookie `httpOnly` con `SameSite` (y el servidor comprobando la cabecera `Origin` en lo que modifica datos), que el navegador adjunta solo.
Lo hago asi porque JavaScript no puede leer esa cookie, de modo que un XSS o una dependencia comprometida no se la lleva, cosa que si pasaria con `localStorage` o una variable global.
