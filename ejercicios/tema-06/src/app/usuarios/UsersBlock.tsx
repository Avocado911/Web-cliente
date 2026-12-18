import { getUsers, type CacheMode } from "@/lib/users";

// Server Component async: hace el fetch directamente con await
export default async function UsersBlock({ mode, title }: { mode: CacheMode; title: string }) {
  const { users, date, error } = await getUsers(mode);
  return (
    <article className="rounded-lg border bg-white p-4">
      <h2 className="font-semibold">{title}</h2>
      {error ? (
        <p className="mt-2 text-red-600">No se pudo cargar: {error}</p>
      ) : (
        <>
          <ul className="mt-2 list-disc pl-5 text-sm">
            {users.map((u) => (
              <li key={u.id}>
                {u.name} <span className="text-slate-500">({u.email})</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-slate-500">Cabecera date de la respuesta: {date}</p>
        </>
      )}
    </article>
  );
}
