# Misión 3 · «Aurora UI», tu librería de componentes 🧱 (nivel 2)

**Objetivo:** un pequeño sistema de diseño propio: `<Boton>`, `<Badge>`, `<Card>` e `<Input>` con variantes, tokens en `@theme` y combinación segura de clases.
**Practicas:** `@theme`, `clsx` + `tailwind-merge`, patrón de variantes, componentes por props.

Fases: tokens (rampa `--color-aurora-50…700` en oklch, `--font-display`, `--radius-card` en `src/index.css`); `cn()` en `cn.js` con `rounded-card` registrado (`extendTailwindMerge`); `<Boton>` con variantes sólido/contorno/fantasma, tamaños sm/md/lg y `className` sobrescribible; `<Badge>` y `<Card>`; `<Input>` con etiqueta, error y foco accesible; `Showcase.jsx` con todo.

## Criterios

- [x] Los cuatro componentes viven en esta carpeta y se usan solo por props.
- [x] `bg-aurora-*`, `font-display` y `rounded-card` funcionan (tokens de `@theme`).
- [x] `cn()` resuelve conflictos: `className="px-8"` elimina el `px-4` base y `rounded-none` el `rounded-card` (comprobado con node: `cn('rounded-card px-4','rounded-none px-8')` → `rounded-none px-8`).
- [x] Ninguna variante se construye concatenando trozos de clase.
- [x] `disabled` y foco por teclado cuidados en botón e input.
- [x] La Showcase renderiza todo sin errores (build y lint limpios).

## Retos hechos

- Variante `peligro` y `<Spinner>` con `motion-safe:animate-spin` como estado `loading` del botón.
