"use client";
// cliente: el buscador reacciona mientras se escribe (estado + efecto + router).
// No filtra el: cambia la URL y el filtro lo hace el servidor en la page
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { buildCatalogQuery } from "@/lib/query";

type Props = { initialQuery: string; initialSort: string; shelf?: string };

export default function SearchBox({ initialQuery, initialSort, shelf }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState(initialSort);
  // ultima URL pedida: al montar ya estamos en ella, no hay que volver a pedirla
  const lastUrl = useRef(buildCatalogQuery({ q: initialQuery, sort: initialSort, shelf }));

  useEffect(() => {
    // debounce: espera 300 ms sin teclear antes de pedir otra pagina al servidor
    const timer = setTimeout(() => {
      const next = buildCatalogQuery({ q: query, sort, shelf });
      if (next === lastUrl.current) return;
      lastUrl.current = next;
      // replace y no push: cada letra no debe ser una entrada del historial
      router.replace(`${pathname}${next}`, { scroll: false });
    }, 300);
    // si se teclea otra letra antes de 300 ms, se cancela el anterior
    return () => clearTimeout(timer);
  }, [query, sort, shelf, pathname, router]);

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
