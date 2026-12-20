import Link from 'next/link';

export default function ProductNotFound() {
  return (
    <section>
      <h1>Ese producto no existe</h1>
      <Link href="/">Volver al catálogo</Link>
    </section>
  );
}
