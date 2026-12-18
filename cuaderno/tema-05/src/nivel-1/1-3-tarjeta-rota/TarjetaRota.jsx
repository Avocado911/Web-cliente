// Tarjeta arreglada. Cada cambio respecto a la version rota:
//  - "block flex": dos display a la vez -> solo flex, y flex-col para apilar titulo y texto
//  - "w-[303px] max-w-sm": ancho arbitrario que choca con el max-w -> w-full max-w-sm (se adapta y no pasa de 24rem)
//  - "p-2 p-6": dos paddings -> p-6 (el sistema de espaciado, 1.5rem)
//  - "text-left text-center": alineaciones contrarias -> text-left
//  - "rounded-lg rounded-[13px]": dos radios, uno arbitrario -> rounded-lg
//  - "m-[17px]": margen inventado -> m-4 (1rem de la escala)
//  - "text-xl text-[19px]": dos tamanos -> text-xl
//  - "font-bold font-light": dos pesos -> font-bold
//  - "mt-[9px]": -> mt-2 (0.5rem)
//
// Quien gana cuando dos utilidades chocan? No lo decide el orden en el atributo class, sino el orden
// de las reglas dentro del CSS generado por Tailwind, que uno no ve al escribir: por eso la respuesta
// honesta es "no se sabe con certeza". Cuando las clases llegan por props, tailwind-merge (con cn())
// elimina las perdedoras y deja solo la ultima del mismo grupo.
export default function TarjetaRota() {
  return (
    <article className="m-4 flex w-full max-w-sm flex-col rounded-lg bg-white p-6 text-left shadow-md dark:bg-slate-950">
      <h2 className="text-xl font-bold">Oferta especial</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-300">Solo hoy, envío gratis.</p>
    </article>
  )
}
