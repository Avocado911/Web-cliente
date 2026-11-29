// Modo oscuro: alterna la clase .dark en <html> (la lee @custom-variant dark) y la guarda
export function setupTheme() {
  const toggle = document.querySelector('#theme-toggle')
  if (!toggle) return

  toggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark')
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light')
    } catch {
      // en modo privado puede fallar: el tema cambia igual, solo no se recuerda
    }
  })
}
