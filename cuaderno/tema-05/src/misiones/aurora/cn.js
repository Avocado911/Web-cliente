import clsx from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// twMerge no conoce nuestro token rounded-card (--radius-card en @theme):
// se registra en el tema "radius" para que rounded-none lo sustituya y no convivan
const twMerge = extendTailwindMerge({
  extend: { theme: { radius: ['card'] } },
})

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
