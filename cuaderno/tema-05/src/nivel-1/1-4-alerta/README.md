# 1.4 · Alerta con tres humores (nivel 1, sin IA)

Crea `<Alerta tipo="exito" | "aviso" | "error">` con: borde izquierdo grueso de color, fondo muy claro del mismo color, título en seminegrita y texto secundario apagado. Usa un objeto JavaScript que asocie cada tipo con sus clases (esmeralda, ámbar y rojo).

```jsx
<Alerta tipo="exito" titulo="¡Guardado!">
  Tus cambios se han guardado correctamente.
</Alerta>
```

Pista: `border-l-4`, `bg-emerald-50`, `text-emerald-800`… y Tailwind necesita ver las clases completas en el código: nada de construir `bg-${color}-50` concatenando.

## Solución

`Alerta.jsx` con el objeto `TIPOS` (clases completas por tipo, con par `dark:`); `AlertaDemo.jsx` muestra los tres.
