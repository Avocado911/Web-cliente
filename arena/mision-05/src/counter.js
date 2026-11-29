// Contador del precio inflado: sube de 0 a la cifra cuando aparece en pantalla
const formatter = new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

function animate(el, target, duration = 1600) {
  const start = performance.now()
  const step = (now) => {
    const t = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(1 - t, 3) // ease-out cubico: rapido al principio, frena al final
    el.textContent = formatter.format(target * eased)
    if (t < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

export function setupCounters() {
  // con reduced motion se queda el numero final que ya viene en el HTML
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      animate(entry.target, Number(entry.target.dataset.countTo))
      observer.unobserve(entry.target)
    })
  })
  document.querySelectorAll('[data-count-to]').forEach((el) => observer.observe(el))
}
