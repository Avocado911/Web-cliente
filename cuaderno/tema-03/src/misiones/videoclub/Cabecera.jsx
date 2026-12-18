import { useTema } from "./TemaContext.js";

export default function Cabecera() {
  const { tema, alternarTema } = useTema();
  return (
    <header>
      <h2>Videoclub Nebula</h2>
      <button onClick={alternarTema}>{tema === "claro" ? "🌙" : "☀️"}</button>
    </header>
  );
}
