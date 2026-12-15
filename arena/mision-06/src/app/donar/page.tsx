import type { Metadata } from "next";
import DonationForm from "@/components/DonationForm";

export const metadata: Metadata = { title: "Donar un libro" };

export default function DonatePage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <header>
        <h1 className="font-serif text-4xl text-gold">Donar un libro</h1>
        <p className="text-mist">
          Si falta en las estanterías, añádelo. Se valida aquí y otra vez en el servidor
          (<code className="text-arcane">POST /api/libros</code>).
        </p>
        {/* honestidad con el usuario: los datos viven en memoria (ver la Autopsia del README) */}
        <p role="note" className="mt-3 rounded-md border border-gold/40 p-3 text-sm text-mist">
          <strong className="text-gold">Biblioteca de demostración.</strong> Las donaciones se guardan
          en la memoria del servidor: desaparecen cuando se reinicia y, en producción, puede que no
          las vea quien entre por otra instancia.
        </p>
      </header>
      <DonationForm />
    </div>
  );
}
