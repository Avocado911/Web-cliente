import type { Metadata } from "next";
import MyShelf from "@/components/MyShelf";

export const metadata: Metadata = { title: "Mi estantería" };

// la pagina es de servidor; la lista, de cliente: los favoritos viven en el
// localStorage del navegador y el servidor no puede leerlos
export default function ShelfPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-serif text-4xl text-gold">Mi estantería</h1>
        <p className="text-mist">Los libros que has guardado. Se quedan en este navegador.</p>
      </header>
      <MyShelf />
    </div>
  );
}
