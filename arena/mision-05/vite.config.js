import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// Tailwind v4 entra como plugin de Vite: no hay tailwind.config.js ni postcss.config.js
export default defineConfig({
  plugins: [tailwindcss()],
})
