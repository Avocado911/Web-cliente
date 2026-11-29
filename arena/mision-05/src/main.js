// Punto de entrada: carga los estilos y engancha cada parte interactiva
import './style.css'
import { setupMenu } from './menu.js'
import { setupTheme } from './theme.js'
import { renderConcerts } from './concerts.js'
import { renderQr } from './ticket.js'
import { setupWaitlist } from './waitlist.js'
import { setupReveal } from './reveal.js'
import { setupCounters } from './counter.js'

setupMenu()
setupTheme()
renderConcerts()
renderQr()
setupWaitlist()
// el reveal va despues de pintar el cartel para que tambien vea sus tarjetas
setupReveal()
setupCounters()
