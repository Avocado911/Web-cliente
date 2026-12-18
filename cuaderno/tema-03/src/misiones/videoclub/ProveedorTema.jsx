import { useEffect, useState } from "react";
import { TemaContext } from "./TemaContext.js";

export function ProveedorTema({ children }) {
  // inicializador perezoso: localStorage se lee solo en el primer render
  const [tema, setTema] = useState(() => localStorage.getItem("tema") ?? "claro");

  // unico efecto: sincroniza con el exterior (titulo del documento y localStorage)
  useEffect(() => {
    document.title = `Videoclub Nebula (${tema})`;
    localStorage.setItem("tema", tema);
  }, [tema]);

  const alternarTema = () => setTema((t) => (t === "claro" ? "oscuro" : "claro"));

  return <TemaContext.Provider value={{ tema, alternarTema }}>{children}</TemaContext.Provider>;
}
