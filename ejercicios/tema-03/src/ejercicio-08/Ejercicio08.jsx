import { createContext, useContext, useState } from "react";

const TemaContext = createContext("claro");

function ProveedorTema({ children }) {
  const [tema, setTema] = useState("claro");
  const alternar = () => setTema((t) => (t === "claro" ? "oscuro" : "claro"));
  return <TemaContext.Provider value={{ tema, alternar }}>{children}</TemaContext.Provider>;
}

// nieto: lee el tema directamente, sin que los componentes de en medio lo pasen
function Nieto() {
  const { tema } = useContext(TemaContext);
  return <p>El tema actual es {tema}.</p>;
}

function Selector() {
  const { alternar } = useContext(TemaContext);
  return <button onClick={alternar}>Cambiar tema</button>;
}

// componentes intermedios sin props: aqui estaria el prop drilling
function Padre() {
  return <Hijo />;
}

function Hijo() {
  return <Nieto />;
}

function Panel() {
  const { tema } = useContext(TemaContext);
  return (
    <div className={`panel panel-${tema}`}>
      <Selector />
      <Padre />
    </div>
  );
}

export default function Ejercicio08() {
  return (
    <section>
      <h2>Tema con useContext</h2>
      <ProveedorTema>
        <Panel />
      </ProveedorTema>
    </section>
  );
}
