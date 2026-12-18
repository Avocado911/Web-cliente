import { cn } from './cn.js'

export default function Card({ className, children }) {
  return (
    <div
      className={cn(
        'rounded-card border-aurora-100 border bg-white p-6 shadow-md dark:border-slate-700 dark:bg-slate-900',
        className,
      )}
    >
      {children}
    </div>
  )
}
