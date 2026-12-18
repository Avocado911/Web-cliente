import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// tailwind v4 va como plugin de vite: no hay tailwind.config.js
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
