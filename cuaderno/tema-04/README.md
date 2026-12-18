# Cuaderno 4 · Formularios y peticiones HTTP

Un unico proyecto para todo el cuaderno: cada ejercicio en su carpeta dentro de `src/`. `App.jsx` deja elegir cual se ve (el 1.1 no tiene pantalla: `npm run lab`). El `QueryClientProvider` esta en `src/main.jsx`.

```bash
npm install
npm run dev      # app con todos los ejercicios
npm run lab      # 1.1: laboratorio de Zod con node (sin React)
```

El reto jefe usa `VITE_API_URL` (copia `.env.example` a `.env`) y una API local con json-server: ver `src/reto/README.md`.

| Nivel | Ejercicio | Carpeta |
|---|---|---|
| 1 (sin IA) | 1.1 Zod en el laboratorio (sin React) | `src/nivel-1/1-1-laboratorio-zod` |
| 1 (sin IA) | 1.2 Tu primer formulario con register | `src/nivel-1/1-2-newsletter` |
| 1 (sin IA) | 1.3 Un fetch a prueba de balas | `src/nivel-1/1-3-cazador-404` |
| 1 (sin IA) | 1.4 Autopsia en DevTools | `src/nivel-1/1-4-autopsia-devtools` |
| 2 (IA como pair) | Mision 1 · Inscripcion a «HackU-tad 2026» | `src/misiones/hackathon` |
| 2 (IA como pair) | Mision 2 · Explorador de productos «TiendaLab» | `src/misiones/tienda` |
| 2 (IA como pair) | Mision 3 · El muro de mensajes «Agora» | `src/misiones/agora` |
| 3 (IA libre) | Reto jefe · «Mission Control» | `src/reto` |

Logros: 🧪 Quimica con Zod · 🪶 Peso pluma · 🛡️ Cazador de 404 · 🔬 Forense de red · 📋 Portero de la hackathon · 🔀 Validacion cruzada · 🗺️ Cartografo de la cache · 🔑 Maestro de llaves · 🔄 Sincronizador · 🕵️ Desconfiado profesional · 🏗️ Arquitecto · 👑 Mission Control.

Nota sobre el 1.1: el enunciado lo situa en `src/nivel1/laboratorio.js`; aqui esta en `src/nivel-1/1-1-laboratorio-zod/laboratorio.js` para seguir el esquema de carpetas del resto.
