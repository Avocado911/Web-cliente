# Ejercicio 6 · El contador, por fin probado

**Enunciado.** Prueba el contador de la Unidad 3 (boton +3 con funcion actualizadora) con RTL y user-event: valor inicial, un clic, y que +3 sube exactamente 3. Escribe el test contra la version con el bug de la instantanea.

**Ficheros.** `Contador.jsx`, `ContadorConBug.jsx`, `Contador.test.jsx`

**Correr.** `npm run test:run -- src/ejercicio-06`

**Notas.** El test de +3 contra `ContadorConBug` esta marcado con `it.fails`: el componente solo sube 1, el test falla de verdad y por eso `it.fails` lo da por bueno y la suite queda verde.
