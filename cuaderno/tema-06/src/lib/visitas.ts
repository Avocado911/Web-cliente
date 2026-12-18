export type Visita = { id: number; autor: string; mensaje: string; fecha: string };

// resultado que devuelve la server action
export type Estado = { ok: boolean; mensaje: string; autor?: string; texto?: string };

// almacen en memoria. En globalThis para que lo compartan la action y el route handler
// aunque Next cargue el modulo por separado en cada bundle
const store = globalThis as typeof globalThis & { __visitas?: Visita[] };
if (!store.__visitas) store.__visitas = [];

export async function getVisitas(): Promise<Visita[]> {
  return store.__visitas!;
}

export async function anadirVisita(autor: string, mensaje: string): Promise<Visita> {
  const lista = store.__visitas!;
  const visita = { id: lista.length + 1, autor, mensaje, fecha: new Date().toISOString() };
  lista.push(visita);
  return visita;
}

// validacion comun a las dos puertas (action y route handler)
export function validarVisita(autor: unknown, mensaje: unknown): { autor: string; mensaje: string } | null {
  const a = typeof autor === "string" ? autor.trim() : "";
  const m = typeof mensaje === "string" ? mensaje.trim() : "";
  if (!a || !m) return null;
  return { autor: a, mensaje: m };
}
