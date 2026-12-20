// respuesta al prompt 2 pasada a JSX de forma mecanica: class -> className y etiquetas cerradas; las clases no cambian
export default function Card() {
  return (
    <article className="w-full md:max-w-xs bg-white md:rounded-2xl shadow-lg overflow-hidden">
        {/* Imagen arriba */}
        <img
          src="https://picsum.photos/400/300"
          alt="Auriculares inalámbricos negros"
          className="w-full h-48 object-cover"
        />
    
        <div className="p-5 flex flex-col gap-3">
          {/* Título */}
          <h2 className="text-xl font-bold text-gray-900">Auriculares Pro X</h2>
    
          {/* Descripción corta */}
          <p className="text-sm text-gray-600">
            Sonido nítido, cancelación de ruido y 30 horas de batería.
          </p>
    
          {/* Precio destacado */}
          <p className="text-3xl font-extrabold text-indigo-600">
            59,99 €
          </p>
    
          {/* Botón de compra */}
          <button
            type="button"
            className="w-full bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Comprar
          </button>
        </div>
      </article>
  )
}
