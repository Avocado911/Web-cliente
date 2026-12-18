import { cn } from '../ejercicio-10/cn.js'

// tarjeta de estadistica reutilizable: etiqueta, valor y variacion con signo
export default function StatCard({ label, value, change, className }) {
  const positive = change >= 0
  return (
    <article className={cn('rounded-xl bg-white p-5 shadow dark:bg-gray-900', className)}>
      <p className="text-sm font-medium text-gray-600 dark:text-gray-300">{label}</p>
      <p className="mt-2 text-3xl font-bold tabular-nums">{value}</p>
      {/* el signo y la flecha acompanan al color: no se comunica solo con color */}
      <p
        className={cn(
          'mt-2 text-sm font-semibold',
          positive ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400',
        )}
      >
        {positive ? '▲ +' : '▼ '}
        {change.toString().replace('.', ',')} %
      </p>
    </article>
  )
}
