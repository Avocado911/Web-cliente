import Boton from './Boton.jsx'

export default function Ejercicio10() {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap gap-4">
        <Boton>Primario</Boton>
        <Boton variante="secundario">Secundario</Boton>
        <Boton variante="peligro">Peligro</Boton>
        <Boton disabled>Deshabilitado</Boton>
      </div>
      <div>
        <h2 className="mb-3 font-semibold">Sobrescribir con className</h2>
        <div className="flex flex-wrap items-center gap-4">
          {/* px-8 reemplaza al px-4 base; rounded-full al rounded-lg; bg-emerald-700 al de la variante */}
          <Boton className="px-8">px-8 (más ancho)</Boton>
          <Boton variante="peligro" className="rounded-full">
            rounded-full
          </Boton>
          <Boton className="bg-emerald-700 hover:bg-emerald-800">Otro color</Boton>
        </div>
      </div>
    </section>
  )
}
