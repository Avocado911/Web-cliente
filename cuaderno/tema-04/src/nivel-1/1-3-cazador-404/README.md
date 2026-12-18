# 1.3 Un fetch a prueba de balas

10 min · sin IA · nivel 1

`obtenerUsuario(id)`: GET a `https://jsonplaceholder.typicode.com/users/{id}`, comprueba `respuesta.ok`, lanza `Error HTTP: {status}` y devuelve `respuesta.json()`. Desde un boton:

- `obtenerUsuario(1)`: pinta el nombre por consola.
- `obtenerUsuario(9999)`: comprueba que tu `throw` se ejecuta (la API devuelve 404).
- Comenta la comprobacion de `ok` y repite. ¿Que error obtienes ahora y por que es mas confuso?

Moraleja para recitar: **fetch no rechaza la promesa con un 404.** Logro 🛡️ Cazador de 404.

Solucion: `servicios.js` + `CazadorDe404.jsx`. El tercer boton usa la version sin comprobar.

## Sin la comprobacion de ok

Con el 9999 sin `ok`, `respuesta.json()` devuelve `{}` (jsonplaceholder responde un cuerpo vacio), asi que no hay error ninguno: la app pinta un objeto vacio como si fuera un usuario y el fallo aparece mas tarde y en otro sitio (`usuario.name` es `undefined`). Con la comprobacion el fallo salta ahi mismo, con el codigo HTTP.
