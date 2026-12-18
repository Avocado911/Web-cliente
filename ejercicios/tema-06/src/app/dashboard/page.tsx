import Reloj from "@/components/Reloj";

// ejercicio 4: Server Component (sin directiva) con un texto fijo y el reloj dentro
export default function DashboardPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="mt-2 text-slate-600">Este texto fijo se renderiza en el servidor.</p>
      <div className="mt-6 rounded-lg border bg-white p-6">
        <Reloj />
      </div>
    </section>
  );
}
