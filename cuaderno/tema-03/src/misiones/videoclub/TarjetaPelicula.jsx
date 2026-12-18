import { useTema } from "./TemaContext.js";

export default function TarjetaPelicula({ pelicula }) {
  // la tarjeta lee el tema del contexto: nadie se lo pasa por props
  const { tema } = useTema();
  return (
    <article className={`pelicula pelicula-${tema}`}>
      <h3>{pelicula.titulo}</h3>
      <p>
        {pelicula.genero} · {pelicula.ano}
      </p>
      <p>Nota: {pelicula.nota}</p>
    </article>
  );
}
