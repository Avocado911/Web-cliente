import clsx from 'clsx'
import { twMerge } from 'tailwind-merge'

// helper cn(): clsx arma la cadena con condiciones y twMerge quita los conflictos de Tailwind
// (si llegan px-4 y px-8, se queda solo el ultimo)
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
