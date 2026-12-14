import Link from "next/link";

// cualquier URL que no coincide con ninguna ruta
export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-4 py-20 text-center">
      <p className="font-serif text-7xl text-arcane">404</p>
      <h1 className="font-serif text-3xl text-gold">Este pasillo no lleva a ninguna parte</h1>
      <p className="text-mist">La biblioteca es grande, pero esta sala no existe.</p>
      <Link href="/" className="rounded-md bg-arcane px-4 py-2 font-semibold text-ink hover:bg-gold">
        Volver a la entrada
      </Link>
    </div>
  );
}
