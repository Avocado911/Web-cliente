"use client";
// cliente: el buscador reacciona mientras se escribe (estado + efecto + router).
// No filtra el: cambia la URL y el filtro lo hace el servidor en la page
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { buildCatalogQuery } from "@/lib/query";

type Props = { initialQuery: string; initialSort: string; shelf?: string };

export default function SearchBox({ initialQuery, initialSort, shelf }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState(initialSort);

  // la URL que le llega del servidor y la ultima que ya tenemos en cuenta
  // (la de las props o la que acabamos de pedir nosotros al escribir)
  const urlFromProps = buildCatalogQuery({ q: initialQuery, sort: initialSort, shelf });
  const [knownUrl, setKnownUrl] = useState(urlFromProps);

  // si la URL cambia por otra via (boton atras, menu de estanterias, un enlace),
  // el input se pone al dia con ella. Se hace durante el render y no en un
  // efecto para no pintar un frame con el texto viejo (patron de la doc de React)
  if (urlFromProps !== knownUrl) {
    setKnownUrl(urlFromProps);
    setQuery(initialQuery);
    setSort(initialSort);
  }

  useEffect(() => {
    // debounce: espera 300 ms sin teclear antes de pedir otra pagina al servidor
    const timer = setTimeout(() => {
      const next = buildCatalogQuery({ q: query, sort, shelf });
      // ya estamos ahi (al montar, o tras ponernos al dia): no se pide nada
      if (next === knownUrl) return;
      // se apunta antes de que llegue la respuesta: cuando lleguen las props
      // nuevas con esta URL no se pisara lo que se haya seguido escribiendo
      setKnownUrl(next);
      // replace y no push: cada letra no debe ser una entrada del historial
      router.replace(`${pathname}${next}`, { scroll: false });
    }, 300);
    // si se teclea otra letra antes de 300 ms, se cancela el anterior
    return () => clearTimeout(timer);
  }, [query, sort, shelf, knownUrl, pathname, router]);

  return (
    <form role="search" onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3 sm:flex-row">
      <label className="flex-1">
        <span className="sr-only">Buscar por título o autor</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por título o autor…"
          className="w-full rounded-md border border-line bg-panel px-4 py-2 placeholder:text-mist/70 focus:border-arcane focus:outline-none"
        />
      </label>
      <label className="flex items-center gap-2 text-sm text-mist">
        Ordenar por
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-md border border-line bg-panel px-3 py-2 text-vellum"
        >
          <option value="titulo">Título</option>
          <option value="anio">Año</option>
          <option value="paginas">Páginas</option>
        </select>
      </label>
    </form>
  );
}
