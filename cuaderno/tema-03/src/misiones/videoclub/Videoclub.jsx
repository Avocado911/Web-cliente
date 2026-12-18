import { useState } from "react";
import { PELICULAS } from "./peliculas.js";
import { ProveedorTema } from "./ProveedorTema.jsx";
import Cabecera from "./Cabecera.jsx";
import Catalogo from "./Catalogo.jsx";
import "./videoclub.css";

const GENEROS = ["todos", ...new Set(PELICULAS.map((p) => p.genero))];

function Contenido() {
  const [busqueda, setBusqueda] = useState("");
  const [genero, setGenero] = useState("todos");

  // lista derivada: se calcula en el render, no vive en ningun estado
  const visibles = PELICULAS.filter(
    (p) => p.titulo.toLowerCase().includes(busqueda.toLowerCase()) && (genero === "todos" || p.genero === genero),
  );

  return (
    <>
      <Cabecera />
      <input value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Buscar por titulo" />
      <select value={genero} onChange={(e) => setGenero(e.target.value)}>
        {GENEROS.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
      <Catalogo peliculas={visibles} />
    </>
  );
}

export default function Videoclub() {
  return (
    <section>
      <ProveedorTema>
        <Contenido />
      </ProveedorTema>
    </section>
  );
}
