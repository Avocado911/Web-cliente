// Componente Saludo: recibe nombre por props y lo pinta
function Saludo({ nombre }) {
  return <p>Hola, {nombre}</p>;
}

export default function Ejercicio01() {
  return (
    <section>
      <h2>Hola componente</h2>
      {/* el mismo componente tres veces: cada uno con sus props */}
      <Saludo nombre="Alfredo" />
      <Saludo nombre="Marta" />
      <Saludo nombre="Pablo" />
    </section>
  );
}
