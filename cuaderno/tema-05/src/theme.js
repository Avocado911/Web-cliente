import { useState } from 'react'

const KEY = 'tema-elegido'

// lee el tema guardado (o el del sistema) y lo aplica a <html> antes de pintar
function initialDark() {
  const saved = localStorage.getItem(KEY)
  const dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.classList.toggle('dark', dark)
  return dark
}

// hook compartido: alterna la clase dark en <html> y recuerda la eleccion en localStorage
export function useTheme() {
  const [dark, setDark] = useState(initialDark)

  function toggle() {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem(KEY, next ? 'dark' : 'light')
    setDark(next)
  }

  return { dark, toggle }
}
