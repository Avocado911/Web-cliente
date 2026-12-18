import FormularioVisita from "@/components/FormularioVisita";
import { getVisitas } from "@/lib/visitas";

// la lista cambia con cada firma: nada de prerender estatico
export const dynamic = "force-dynamic";
export const metadata = { title: "El libro de visitas" };

const formato = new Intl.DateTimeFormat("es-ES", { dateStyle: "long", timeStyle: "short" });

export default async function VisitasPage() {
  const visitas = await getVisitas();
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-3xl font-bold">El libro de visitas 📖</h1>
      <p className="mt-1 text-gray-600">{visitas.length} firmas</p>
      <div className="mt-6">
        <FormularioVisita />
      </div>
      <ul className="mt-8 space-y-3">
        {[...visitas].reverse().map((v) => (
          <li key={v.id} className="rounded border bg-white p-3">
            <strong>{v.autor}</strong>{" "}
            <span className="text-xs text-gray-500">{formato.format(new Date(v.fecha))}</span>
            <p>{v.mensaje}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
