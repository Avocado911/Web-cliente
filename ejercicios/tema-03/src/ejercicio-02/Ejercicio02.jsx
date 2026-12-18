// children es lo que se escribe entre las etiquetas: aqui la descripcion
function Tarjeta({ nombre, rol, online, children }) {
  return (
    <article className="tarjeta">
      <h3>{nombre}</h3>
      <p>{rol}</p>
      {/* online es booleano, asi que && es seguro (con un numero pintaria 0) */}
      {online && <p className="online">● En linea</p>}
      <div>{children}</div>
    </article>
  );
}

export default function Ejercicio02() {
  return (
    <section>
      <h2>Tarjeta de perfil</h2>
      <Tarjeta nombre="Lucia" rol="Frontend" online={true}>
        Le gusta maquetar con grid.
      </Tarjeta>
      <Tarjeta nombre="Diego" rol="Backend" online={false}>
        Prefiere las bases de datos.
      </Tarjeta>
    </section>
  );
}
