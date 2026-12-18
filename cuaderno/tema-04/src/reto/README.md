# Reto jefe · «Mission Control» 👑

🟢 IA libre (declarada) · 3-4 h · nivel 3

Gestor de tareas de la asociacion de estudiantes: todo lo de la unidad, con estructura real.

## Requisitos funcionales

1. Listado (`["tareas"]`): titulo, responsable y estado.
2. Crear con RHF + Zod (`z.enum`, `z.coerce`) → `useMutation` + invalidacion + `reset`.
3. Borrar y 4. completar (PATCH del estado): mutacion + invalidacion cada una.
5. Toda respuesta pasa por un esquema Zod.
6. `VITE_API_URL` en `.env`; nada de URLs a mano.

## Arquitectura

```
src/reto/
├── services/tareas.js        # fetch + Zod: la red
├── schemas/tarea.js          # esquema del formulario y de la respuesta
├── components/
│   ├── ListaTareas.jsx       # useQuery
│   ├── TarjetaTarea.jsx      # borrar / completar
│   ├── FormularioTarea.jsx   # RHF + useMutation
│   └── ErrorBoundary.jsx     # reto extra
└── MissionControl.jsx        # une las piezas (el QueryClientProvider esta en src/main.jsx)
```

## Como arrancarlo

```bash
cp .env.example .env              # VITE_API_URL=http://localhost:4000
npx json-server db.json --port 4000   # API local que persiste (en otra terminal)
npm run dev
```

Los ids que genera json-server son de texto: `taskSchema` acepta `string` o `number`. (No he podido probar contra json-server al escribirlo: solo `build` y `lint`.)

## Retos extra (hechos)

- Filtro por estado y contador derivado de `data` (sin estado propio).
- `ErrorBoundary` alrededor de formulario y lista.

## Autoevaluacion (rubrica)

| Criterio | Nivel | Donde |
|---|---|---|
| Formulario | 🥇 esquema Zod con `zodResolver`, mensajes en español, `reset` tras crear | `schemas/tarea.js`, `FormularioTarea.jsx` |
| Queries | 🥇 `isPending` / `isError` / `isFetching` diferenciados + `staleTime` razonado en comentario | `ListaTareas.jsx` |
| Mutaciones | 🥇 crear + borrar + completar con invalidacion y feedback de `isPending` / `isError` en cada boton | `TarjetaTarea.jsx`, `FormularioTarea.jsx` |
| Robustez | 🥇 `response.ok`, respuestas validadas con Zod y errores de red y de Zod con mensajes distintos | `services/tareas.js`, `ListaTareas.jsx` |
| Arquitectura | 🥇 capa `services/` separada y esquemas reutilizados entre formulario y respuesta (`taskSchema` extiende `taskFormSchema`) | `schemas/tarea.js` |
| Configuracion | 🥇 `VITE_API_URL` en `.env` fuera de git y `.env.example` documentado | `.env.example` |
