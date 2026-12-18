import Link from "next/link";

// ejercicio 3: listado con enlaces a tres productos
export default function ProductsPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Productos</h1>
      <ul className="mt-4 list-disc pl-6">
        {[1, 2, 3].map((id) => (
          <li key={id}>
            <Link href={`/productos/${id}`} className="text-indigo-600 hover:underline">
              Producto {id}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
