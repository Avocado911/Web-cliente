import TarjetaPelicula from "./TarjetaPelicula.jsx";

export default function Catalogo({ peliculas }) {
  if (peliculas.length === 0) {
    return <p>No hemos encontrado nada con esos filtros, prueba con otra busqueda.</p>;
  }
  return (
    <div className="rejilla">
      {peliculas.map((p) => (
        <TarjetaPelicula key={p.id} pelicula={p} />
      ))}
    </div>
  );
}
