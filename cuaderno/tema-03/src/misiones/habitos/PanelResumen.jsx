// sin useState: todo se calcula de los habitos que llegan por props
export default function PanelResumen({ habitos }) {
  const hechos = habitos.filter((h) => h.hechoHoy).length;
  const mejorRacha = habitos.reduce((max, h) => Math.max(max, h.racha), 0);

  return (
    <p>
      {hechos} de {habitos.length} hoy · mejor racha: {mejorRacha}
    </p>
  );
}
