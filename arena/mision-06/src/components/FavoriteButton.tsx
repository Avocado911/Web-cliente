"use client";
// cliente: tiene onClick y lee localStorage
import { useFavorites } from "@/lib/favorites";

export default function FavoriteButton({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const { favorites, toggle } = useFavorites();
  const saved = favorites?.includes(slug) ?? false;

  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      // hasta leer localStorage no se sabe el estado: deshabilitado para no mentir
      disabled={favorites === null}
      aria-pressed={saved}
      className={
        compact
          ? `rounded px-2 py-1 ${saved ? "text-gold" : "text-mist hover:text-vellum"}`
          : `rounded-md border px-4 py-2 ${saved ? "border-gold text-gold" : "border-line text-vellum hover:border-arcane"}`
      }
    >
      {saved ? "★ En mi estantería" : "☆ Guardar"}
    </button>
  );
}
