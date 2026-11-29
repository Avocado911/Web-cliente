// Lista de espera: valida el email con la API del navegador y responde sin recargar
export function setupWaitlist() {
  const form = document.querySelector('#waitlist')
  const msg = document.querySelector('#waitlist-msg')
  if (!form || !msg) return

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const email = form.elements.email
    if (!email.checkValidity()) {
      msg.textContent = 'Ese email no parece válido. Revísalo.'
      email.focus()
      return
    }
    msg.textContent = `¡Dentro! Te escribiremos a ${email.value} cuando abramos.`
    form.reset()
  })
}
