// Menu movil: el boton abre y cierra la lista y actualiza aria-expanded
export function setupMenu() {
  const toggle = document.querySelector('#menu-toggle')
  const menu = document.querySelector('#mobile-menu')
  if (!toggle || !menu) return

  const setOpen = (open) => {
    menu.classList.toggle('hidden', !open)
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú')
  }

  toggle.addEventListener('click', () => setOpen(menu.classList.contains('hidden')))

  // al pulsar un enlace se cierra, si no el menu tapa la seccion a la que saltas
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)))
}
