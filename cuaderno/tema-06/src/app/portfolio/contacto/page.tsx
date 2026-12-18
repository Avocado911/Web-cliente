import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contacto" };

export default function ContactoPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Contacto</h1>
      <p className="mt-2 text-gray-600">Escríbeme desde el correo de la universidad o por GitHub.</p>
    </section>
  );
}
