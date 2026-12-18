import { cn } from './cn.js'

const BASE =
  'rounded-lg px-4 py-2 font-semibold transition focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50'

// cada variante lleva sus clases completas: nada de bg-${color} concatenado
const VARIANTES = {
  primario: 'bg-violet-700 text-white hover:bg-violet-800 focus-visible:ring-violet-600',
  secundario: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus-visible:ring-gray-500',
  peligro: 'bg-red-700 text-white hover:bg-red-800 focus-visible:ring-red-600',
}

export default function Boton({ variante = 'primario', className, children, ...props }) {
  // className va el ultimo para que gane a las clases base sin conflictos
  return (
    <button className={cn(BASE, VARIANTES[variante], className)} {...props}>
      {children}
    </button>
  )
}
