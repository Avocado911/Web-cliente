import Link from "next/link";
import { getOfertaDelDia } from "@/lib/bazar";

// Server Component lento: se mete en <Suspense> para que no retrase la rejilla
export default async function OfertaDelDia() {
  const p = await getOfertaDelDia();
  return (
    <aside className="rounded-lg border-2 border-amber-400 bg-amber-50 p-4">
      <p className="text-xs font-bold uppercase text-amber-700">Oferta del día</p>
      <Link href={`/bazar/${p.id}`} className="text-lg font-semibold hover:underline">{p.title}</Link>
      <p className="text-sm text-gray-600">Solo hoy: {p.price} €</p>
    </aside>
  );
}
