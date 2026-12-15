// estanteria personal en localStorage (la idea de la M2/M3, ahora en Next).
// Sin 'use client': no es un componente, es un modulo de hooks, y la frontera
// esta en los componentes que lo usan (FavoriteButton, MyShelf).
// "client-only" hace que eso no dependa de acordarse: si un Server Component
// importa este modulo, el build falla con un error claro en vez de reventar
// en tiempo de ejecucion al llamar a useState o a localStorage
import "client-only";
import { useEffect, useState } from "react";

const KEY = "arcana-estanteria";
// evento propio para que todos los botones de la pagina se enteren del cambio
const EVENT = "arcana-estanteria-cambio";

export function readFavorites(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    // si alguien ha dejado basura en la clave, se ignora
    return Array.isArray(value) ? value.filter((v) => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export function writeFavorites(slugs: string[]): void {
  localStorage.setItem(KEY, JSON.stringify(slugs));
  window.dispatchEvent(new Event(EVENT));
}

export function useFavorites() {
  // null = aun no se ha leido (en el servidor y en el primer render no hay localStorage)
  const [favorites, setFavorites] = useState<string[] | null>(null);

  useEffect(() => {
    const sync = () => setFavorites(readFavorites());
    sync();
    window.addEventListener(EVENT, sync);
    // "storage" salta si se cambia desde otra pestana
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  function toggle(slug: string) {
    const current = readFavorites();
    writeFavorites(current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug]);
  }

  function remove(slugs: string[]) {
    writeFavorites(readFavorites().filter((s) => !slugs.includes(s)));
  }

  return { favorites, toggle, remove };
}
