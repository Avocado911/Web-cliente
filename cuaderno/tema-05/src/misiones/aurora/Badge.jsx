import { cn } from './cn.js'

const COLORS = {
  aurora: 'bg-aurora-100 text-aurora-700 dark:bg-aurora-700 dark:text-aurora-50',
  exito: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
  aviso: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
  error: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300',
}

export default function Badge({ color = 'aurora', className, children }) {
  return (
    <span className={cn('inline-block rounded-full px-3 py-1 text-xs font-semibold', COLORS[color], className)}>
      {children}
    </span>
  )
}
