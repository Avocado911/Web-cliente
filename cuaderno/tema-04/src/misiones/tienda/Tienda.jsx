import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { buscarProductos, obtenerProducto, obtenerProductos } from "./servicios.js";
import { useDebounced } from "./useDebounced.js";

// Listado. Se puede montar dos veces: con la misma queryKey solo hay una peticion (dedupe)
function ListaProductos({ onSelect, roto }) {
  const { data, isPending, isError, error, isFetching } = useQuery({
    queryKey: ["productos", { roto }],
    queryFn: () => obtenerProductos({ roto }),
    // los productos cambian poco: 60 s sin considerarlos obsoletos evita refetch al volver a montar/reenfocar
    staleTime: 60_000,
  });

  if (isPending) return <p>Cargando productos…</p>;
  if (isError) return <p role="alert" className="error">No se pudieron cargar los productos: {error.message}</p>;
  return (
    <>
      {isFetching && <p className="ayuda">Actualizando…</p>}
      <Resultados productos={data} onSelect={onSelect} />
    </>
  );
}

function Resultados({ productos, onSelect }) {
  if (productos.length === 0) return <p>Sin resultados.</p>;
  return (
    <ul>
      {productos.map((p) => (
        <li key={p.id}>
          <button onClick={() => onSelect(p.id)}>
            {p.title} · {p.price} €
          </button>
        </li>
      ))}
    </ul>
  );
}

// Busqueda: la queryKey incluye el texto, asi que cambiar el texto = nueva query, sin useEffect propio
function Busqueda({ onSelect }) {
  const [texto, setTexto] = useState("");
  const textoRetrasado = useDebounced(texto, 300);

  const { data, isPending, isError, error, isFetching } = useQuery({
    queryKey: ["productos", "busqueda", textoRetrasado],
    queryFn: () => buscarProductos(textoRetrasado),
    enabled: textoRetrasado.length > 0, // sin texto no se pide nada
    staleTime: 60_000,
    placeholderData: keepPreviousData, // mantiene los resultados anteriores mientras llegan los nuevos: sin parpadeos
  });

  return (
    <div>
      <label htmlFor="tienda-busqueda">Buscar productos</label>{" "}
      <input id="tienda-busqueda" type="search" value={texto} onChange={(e) => setTexto(e.target.value)} />
      <div role="status">{isFetching && textoRetrasado && <span className="ayuda"> Buscando…</span>}</div>
      {textoRetrasado.length === 0 && <p className="ayuda">Escribe para buscar.</p>}
      {textoRetrasado.length > 0 && isPending && <p>Cargando…</p>}
      {isError && <p role="alert" className="error">Error en la busqueda: {error.message}</p>}
      {data && <Resultados productos={data} onSelect={onSelect} />}
    </div>
  );
}

// Detalle: la clave lleva el id, asi cada producto tiene su cache
function Detalle({ id }) {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["producto", id],
    queryFn: () => obtenerProducto(id),
    enabled: id !== null,
  });

  if (id === null) return <p className="ayuda">Pulsa un producto para ver el detalle.</p>;
  if (isPending) return <p>Cargando detalle…</p>;
  if (isError) return <p role="alert" className="error">No se pudo cargar el detalle: {error.message}</p>;
  return (
    <article className="tarjeta">
      <h3>{data.title}</h3>
      <p>{data.description}</p>
      <p>
        <strong>{data.price} €</strong> · {data.category}
      </p>
    </article>
  );
}

export default function Tienda() {
  const [seleccionado, setSeleccionado] = useState(null);
  const [duplicado, setDuplicado] = useState(false);
  const [roto, setRoto] = useState(false);

  return (
    <section>
      <h2>TiendaLab</h2>
      <div className="fila">
        <label>
          <input type="checkbox" checked={duplicado} onChange={(e) => setDuplicado(e.target.checked)} /> Montar el listado dos veces (dedupe)
        </label>
        <label>
          <input type="checkbox" checked={roto} onChange={(e) => setRoto(e.target.checked)} /> Simular URL rota
        </label>
      </div>
      <Busqueda onSelect={setSeleccionado} />
      <h3>Listado</h3>
      <ListaProductos onSelect={setSeleccionado} roto={roto} />
      {duplicado && (
        <>
          <h3>Listado (segundo montaje)</h3>
          <ListaProductos onSelect={setSeleccionado} roto={roto} />
        </>
      )}
      <h3>Detalle</h3>
      <Detalle id={seleccionado} />
    </section>
  );
}
