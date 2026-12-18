# Ejercicio 5 · Controller con un componente de terceros

Instala una libreria de UI (`react-select`) e integra su `Select` en un formulario RHF usando `Controller`, con la regla de que es obligatorio elegir una opcion.

Solucion: `Ejercicio05.jsx`. `react-select` no es un `<input>` nativo y no acepta `ref` como `register` espera, asi que se conecta con `Controller` (`field` aporta `value`, `onChange`, `onBlur`, `ref`). La regla `required` va en `rules`; el valor vacio es `null`.
