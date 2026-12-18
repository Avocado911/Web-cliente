export type User = { id: number; name: string; email: string };

export type CacheMode = "no-store" | "revalidate-30" | "default";

export type UsersResult = {
  users: User[];
  // cabecera date de la respuesta: si viene de cache es la del momento en que se guardo
  date: string | null;
  error: string | null;
};

const URL = "https://jsonplaceholder.typicode.com/users";

// segun el modo se pasan unas opciones de cache u otras al fetch
function optionsFor(mode: CacheMode): RequestInit {
  if (mode === "no-store") return { cache: "no-store" };
  if (mode === "revalidate-30") return { next: { revalidate: 30 } };
  return {};
}

export async function getUsers(mode: CacheMode): Promise<UsersResult> {
  try {
    const res = await fetch(URL, optionsFor(mode));
    if (!res.ok) throw new Error(`La API respondio ${res.status}`);
    const users: User[] = await res.json();
    return { users: users.slice(0, 5), date: res.headers.get("date"), error: null };
  } catch (e) {
    // si la red falla no se rompe la pagina: se muestra el mensaje
    return { users: [], date: null, error: e instanceof Error ? e.message : "Error desconocido" };
  }
}
