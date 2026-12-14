// construye la query string del catalogo sin parametros vacios ni por defecto:
// { q: " dune ", orden: "titulo" } -> "?q=dune"
export function buildCatalogQuery({ q, sort, shelf }: { q?: string; sort?: string; shelf?: string }): string {
  const params = new URLSearchParams();
  const query = q?.trim();
  if (query) params.set("q", query);
  if (shelf) params.set("estanteria", shelf);
  // "titulo" es el orden por defecto: no hace falta ensuciar la URL
  if (sort && sort !== "titulo") params.set("orden", sort);
  const text = params.toString();
  return text ? `?${text}` : "";
}

// en la URL una clave puede repetirse (?q=a&q=b) y entonces Next la da como
// array: nos quedamos con la primera, como hace URLSearchParams.get()
export function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}
