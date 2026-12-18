import { useId } from 'react'
import { cn } from './cn.js'

export default function Input({ label, error, className, ...props }) {
  // useId da un id unico para enlazar label, input y mensaje de error
  const id = useId()
  const errorId = id + '-error'
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-slate-800 dark:text-slate-200">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'rounded-lg border bg-white px-3 py-2 text-slate-900 placeholder:text-slate-500 focus-visible:ring-2 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400',
          error
            ? 'border-red-600 focus-visible:ring-red-600 dark:border-red-400 dark:focus-visible:ring-red-400'
            : 'focus-visible:ring-aurora-600 dark:focus-visible:ring-aurora-300 border-slate-400 dark:border-slate-500',
          className,
        )}
        {...props}
      />
      {/* el error lleva texto ademas de color */}
      {error && (
        <p id={errorId} className="text-sm font-medium text-red-700 dark:text-red-400">
          ⚠ {error}
        </p>
      )}
    </div>
  )
}
