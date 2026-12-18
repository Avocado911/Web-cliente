# 1.4 Autopsia en DevTools

10 min · sin IA · nivel 1

Sin codigo nuevo: DevTools → Network (filtro Fetch/XHR), dispara la peticion, localizala y anota en un comentario:

- El metodo y la URL completa.
- El codigo de estado y que significa.
- Dos cabeceras de respuesta: `content-type` y una de CORS (`access-control-allow-origin`).
- El cuerpo (pestana Response o Preview).

Repite con la peticion que falla (404). Logro 🔬 Forense de red.

`Autopsia.jsx` solo tiene dos botones que lanzan las peticiones.

## Anotaciones (valores esperados de jsonplaceholder, por confirmar en tu DevTools)

Peticion correcta:

- Metodo y URL: `GET https://jsonplaceholder.typicode.com/users/1`
- Estado: `200 OK` (la peticion se resolvio bien).
- `content-type`: `application/json; charset=utf-8`
- `access-control-allow-origin`: `*` (cualquier origen puede leer la respuesta; sin ella el navegador bloquearia la lectura).
- Cuerpo: el JSON del usuario 1 (`id`, `name`, `username`, `email`, `address`…).

Peticion que falla:

- `GET https://jsonplaceholder.typicode.com/users/9999`
- Estado: `404 Not Found` (el recurso no existe).
- Cabeceras igual (JSON y CORS `*`).
- Cuerpo: `{}`.

Pendiente: comprobar estos datos en tu navegador (no se han podido mirar al escribir el cuaderno).
