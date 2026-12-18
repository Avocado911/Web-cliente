// boton descrito en el enunciado, solo con utilidades (nada de CSS propio)
export default function BotonCaptura() {
  return (
    <button
      className={
        // fondo violeta intenso, texto blanco seminegrita, esquinas redondeadas, padding x generoso e y moderado, sombra suave
        'cursor-pointer rounded-xl bg-violet-700 px-6 py-2.5 font-semibold text-white shadow-md ' +
        // hover: se oscurece, la sombra crece y todo con transicion
        'transition hover:bg-violet-800 hover:shadow-lg ' +
        // foco de teclado: anillo violeta claro separado del borde; se quita el contorno azul del navegador
        'focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:outline-hidden ' +
        'dark:ring-offset-slate-900'
      }
    >
      Crear cuenta
    </button>
  )
}
