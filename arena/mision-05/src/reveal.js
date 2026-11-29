// Animacion de entrada al hacer scroll con IntersectionObserver (sin escuchar el evento scroll)
export function setupReveal() {
  const items = document.querySelectorAll('[data-reveal]')

  // navegadores sin soporte: se ensena todo y listo
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'))
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      // los que entran a la vez (una fila de tarjetas) salen escalonados, 90 ms entre uno y otro
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, i) => {
          entry.target.style.animationDelay = `${i * 90}ms`
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target) // solo se anima la primera vez
        })
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
  )

  items.forEach((el) => observer.observe(el))
}
