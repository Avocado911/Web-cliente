// cada tipo lleva sus clases completas: Tailwind solo genera lo que ve escrito entero,
// por eso no se construye bg-${color}-50 concatenando
const TIPOS = {
  exito: {
    box: 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950',
    title: 'text-emerald-800 dark:text-emerald-300',
  },
  aviso: { box: 'border-amber-600 bg-amber-50 dark:bg-amber-950', title: 'text-amber-800 dark:text-amber-300' },
  error: { box: 'border-red-600 bg-red-50 dark:bg-red-950', title: 'text-red-800 dark:text-red-300' },
}

export default function Alerta({ tipo = 'exito', titulo, children }) {
  const t = TIPOS[tipo]
  return (
    <div role={tipo === 'error' ? 'alert' : 'status'} className={'rounded-r-lg border-l-4 p-4 ' + t.box}>
      <p className={'font-semibold ' + t.title}>{titulo}</p>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{children}</p>
    </div>
  )
}
