// Tarjeta de producto: imagen, titulo, descripcion y precio
export default function Card({ product }) {
  return (
    <article className="w-full max-w-sm overflow-hidden rounded-xl bg-white shadow-md transition hover:shadow-2xl">
      <img src={product.image} alt={product.alt} className="h-48 w-full object-cover" />
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900">{product.title}</h3>
        <p className="mt-2 text-gray-600">{product.description}</p>
        <p className="mt-4 text-2xl font-bold text-amber-700">{product.price}</p>
      </div>
    </article>
  )
}
