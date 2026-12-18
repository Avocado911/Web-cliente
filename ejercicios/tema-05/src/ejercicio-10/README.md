# Ejercicio 10 · Botón reutilizable con clsx + tailwind-merge

Crea un componente `<Boton>` con una prop `variante` (primario / secundario / peligro) y una prop `className` que permita sobrescribir estilos sin conflictos, usando un helper `cn()`.

- `cn.js`: `cn(...inputs) = twMerge(clsx(inputs))`.
- `Boton.jsx`: clases base + objeto `VARIANTES` + `className` al final.
- Sin `twMerge`, `<Boton className="px-8">` tendría `px-4` y `px-8` a la vez y ganaría la que esté más abajo en el CSS generado, no la que se escribe la última. Con `cn()` queda solo `px-8`.
