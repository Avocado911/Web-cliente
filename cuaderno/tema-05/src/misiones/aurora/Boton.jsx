import { cn } from './cn.js'
import Spinner from './Spinner.jsx'

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition focus-visible:ring-2 focus-visible:ring-aurora-600 focus-visible:ring-offset-2 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-aurora-300 dark:ring-offset-slate-900'

// variantes y tamanos como objetos con clases completas (nada de concatenar trozos)
const VARIANTS = {
  solido:
    'bg-aurora-700 text-white hover:bg-aurora-600 dark:bg-aurora-300 dark:text-slate-900 dark:hover:bg-aurora-200',
  contorno:
    'border-2 border-aurora-700 text-aurora-700 hover:bg-aurora-50 dark:border-aurora-300 dark:text-aurora-300 dark:hover:bg-slate-800',
  fantasma: 'text-aurora-700 hover:bg-aurora-100 dark:text-aurora-300 dark:hover:bg-slate-800',
  peligro: 'bg-red-700 text-white hover:bg-red-800 dark:bg-red-400 dark:text-slate-900 dark:hover:bg-red-300',
}

const SIZES = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2',
  lg: 'px-6 py-3 text-lg',
}

export default function Boton({
  variante = 'solido',
  size = 'md',
  loading = false,
  className,
  children,
  disabled,
  ...props
}) {
  return (
    <button
      className={cn(BASE, VARIANTS[variante], SIZES[size], className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Spinner />}
      {children}
    </button>
  )
}
