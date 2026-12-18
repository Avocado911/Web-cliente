function Esclusa({ abierta, avisos }) {
  return (
    <article className="ficha">
      <p>{abierta ? "🟢 Esclusa abierta" : "🔴 Esclusa cerrada"}</p>
      {/* avisos > 0 es booleano; con solo avisos && se pintaria un 0 suelto */}
      {avisos > 0 && <p>⚠️ Tienes {avisos} avisos pendientes</p>}
    </article>
  );
}

export default function Esclusas() {
  return (
    <section>
      <h2>Estado de la esclusa</h2>
      <Esclusa abierta={true} avisos={2} />
      <Esclusa abierta={false} avisos={0} />
      <Esclusa abierta={true} avisos={0} />
    </section>
  );
}
