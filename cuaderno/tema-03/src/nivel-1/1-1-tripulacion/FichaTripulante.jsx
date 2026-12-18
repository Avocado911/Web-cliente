// especie tiene valor por defecto: si no llega la prop, vale "humana"
function FichaTripulante({ nombre, rol, especie = "humana" }) {
  return (
    <article className="ficha">
      <h3>{nombre}</h3>
      <p>Rol: {rol}</p>
      <p>Especie: {especie}</p>
    </article>
  );
}

export default function Tripulacion() {
  return (
    <section>
      <h2>La tripulacion</h2>
      <FichaTripulante nombre="Capitana Vega" rol="Mando" />
      <FichaTripulante nombre="Zork" rol="Ingeniero" especie="androide" />
      <FichaTripulante nombre="Lyra" rol="Piloto" especie="marciana" />
      <FichaTripulante nombre="Doc Ortega" rol="Medico" />
    </section>
  );
}
