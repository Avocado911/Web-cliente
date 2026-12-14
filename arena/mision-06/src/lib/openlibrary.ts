// datos extra de la obra en OpenLibrary, pedidos desde el servidor
export interface WorkDetails {
  description: string | null;
  subjects: string[];
  firstSentence: string | null;
}

interface OpenLibraryWork {
  description?: string | { value: string };
  subjects?: string[];
  first_sentence?: string | { value: string };
}

// OpenLibrary a veces da un texto y a veces { type, value }
function text(field: string | { value: string } | undefined): string | null {
  if (!field) return null;
  return typeof field === "string" ? field : field.value;
}

export function coverUrl(coverId: number, size: "M" | "L" = "M"): string {
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}

export async function getWorkDetails(olWork: string): Promise<WorkDetails | null> {
  // ISR: la ficha de una obra casi nunca cambia, se revalida una vez al dia
  const res = await fetch(`https://openlibrary.org/works/${olWork}.json`, {
    next: { revalidate: 86400 },
    // si OpenLibrary se cuelga sin responder, a los 5 s se aborta y el error
    // llega a error.tsx; sin esto el fallback de Suspense se quedaria para siempre
    signal: AbortSignal.timeout(5000),
  });
  // obra que no existe en OpenLibrary: no es un fallo nuestro, la ficha sale sin extra
  if (res.status === 404) return null;
  // cualquier otro fallo (caida, 5xx) sube hasta error.tsx
  if (!res.ok) throw new Error(`OpenLibrary respondió ${res.status}`);

  const work = (await res.json()) as OpenLibraryWork;
  return {
    description: text(work.description),
    subjects: (work.subjects ?? []).slice(0, 8),
    firstSentence: text(work.first_sentence),
  };
}
