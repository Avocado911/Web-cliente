// Un boton con todos los estados: hover, foco, pulsado y deshabilitado
export default function Ejercicio02() {
  const base =
    'rounded-lg bg-violet-600 px-5 py-2.5 font-semibold text-white transition ' +
    // hover: cambia el color al pasar el raton
    'hover:bg-violet-800 ' +
    // focus:ring muestra el anillo de foco (tambien al hacer clic)
    'focus:ring-4 focus:ring-violet-300 focus:outline-hidden ' +
    // active: se encoge un poco mientras se pulsa
    'active:scale-95 ' +
    // disabled: atenuado y sin cursor de mano (el cursor normal lo da cursor-not-allowed)
    'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-violet-600'

  return (
    <section className="flex flex-wrap gap-4">
      <button className={base}>Normal</button>
      <button className={base} disabled>
        Deshabilitado
      </button>
    </section>
  )
}
