import { getWorkDetails } from "@/lib/openlibrary";

// Server Component async: hace el fetch en el servidor, sin useEffect y sin
// que el navegador hable nunca con OpenLibrary. Si OpenLibrary falla, el
// error sube al error.tsx de la ficha
export default async function WorkDetails({ olWork }: { olWork: string }) {
  const details = await getWorkDetails(olWork);

  if (!details || (!details.description && details.subjects.length === 0)) {
    return <p className="text-sm text-mist">OpenLibrary no tiene más datos de esta obra.</p>;
  }

  return (
    <section aria-labelledby="archivo" className="rounded-lg border border-line bg-panel/60 p-6">
      <h2 id="archivo" className="mb-3 font-serif text-2xl">Del archivo de OpenLibrary</h2>
      {details.firstSentence && (
        <blockquote className="mb-4 border-l-2 border-gold pl-4 font-serif italic text-mist">
          {details.firstSentence}
        </blockquote>
      )}
      {details.description && (
        // la descripcion viene en ingles y a veces es larga: se recorta
        <p lang="en" className="mb-4 max-w-prose leading-relaxed">
          {details.description.length > 700 ? `${details.description.slice(0, 700)}…` : details.description}
        </p>
      )}
      {details.subjects.length > 0 && (
        <ul className="flex flex-wrap gap-2" aria-label="Temas">
          {details.subjects.map((subject) => (
            <li key={subject} lang="en" className="rounded-full border border-line px-3 py-1 text-xs text-mist">
              {subject}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
