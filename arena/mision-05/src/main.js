// Punto de entrada: carga los estilos y engancha cada parte interactiva
import './style.css'
import { setupMenu } from './menu.js'
import { renderConcerts } from './concerts.js'
import { renderQr } from './ticket.js'
import { setupWaitlist } from './waitlist.js'
import { setupTheme } from './theme.js'

setupMenu()
renderConcerts()
renderQr()
setupWaitlist()
setupTheme()
