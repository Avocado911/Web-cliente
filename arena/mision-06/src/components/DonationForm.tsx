"use client";
// cliente: formulario controlado con validacion en vivo y POST al API propio
import { useRouter } from "next/navigation";
import { useState } from "react";
import { bookInputSchema, fieldErrors } from "@/lib/schema";
import { SHELF_IDS, SHELVES } from "@/lib/types";

const EMPTY = { title: "", author: "", year: "", pages: "", shelf: "", summary: "" };
type Fields = typeof EMPTY;

export default function DonationForm() {
  const router = useRouter();
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function update(field: keyof Fields, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    // al corregir un campo se borra su error; el resto se queda
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    // 1. validacion en el cliente con el mismo esquema que el servidor
    const parsed = bookInputSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }

    // 2. POST al Route Handler; los codigos de estado deciden que pintar
    setPending(true);
    try {
      const res = await fetch("/api/libros", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      // un 500 puede venir sin JSON: sin el catch, res.json() lanzaria y
      // acabariamos diciendo "sin conexion", que es mentira
      const body = await res.json().catch(() => ({}));

      if (res.status === 201) {
        router.push(`/libros/${body.slug}`);
        router.refresh();
        return;
      }
      if (res.status === 400 || res.status === 409) {
        // el servidor manda los errores por campo, igual que el cliente
        setErrors(body.fields ?? {});
        setFormError(body.error);
      } else {
        setFormError(body.error ?? `La biblioteca ha fallado (error ${res.status}). Inténtalo más tarde.`);
      }
    } catch {
      setFormError("Sin conexión con la biblioteca. Inténtalo de nuevo.");
    }
    setPending(false);
  }

  const input =
    "min-h-11 w-full rounded-md border bg-panel px-3 py-2 focus:outline-none aria-[invalid=true]:border-ember border-line focus:border-arcane";

  // ayuda para no repetir label + input + error en cada campo
  function field(name: keyof Fields, label: string, control: React.ReactNode) {
    return (
      <div className="flex flex-col gap-1">
        <label htmlFor={name} className="text-sm text-mist">
          {label}
        </label>
        {control}
        {errors[name] && (
          <p id={`${name}-error`} className="text-sm text-ember">
            {errors[name]}
          </p>
        )}
      </div>
    );
  }

  // props comunes de accesibilidad: el lector de pantalla lee el error del campo
  const a11y = (name: keyof Fields) => ({
    id: name,
    name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 rounded-lg border border-line bg-panel/40 p-6">
      {field("title", "Título", <input {...a11y("title")} className={input} value={values.title} onChange={(e) => update("title", e.target.value)} />)}
      {field("author", "Autor", <input {...a11y("author")} className={input} value={values.author} onChange={(e) => update("author", e.target.value)} />)}

      <div className="grid gap-4 sm:grid-cols-3">
        {field("year", "Año", <input {...a11y("year")} inputMode="numeric" className={input} value={values.year} onChange={(e) => update("year", e.target.value)} />)}
        {field("pages", "Páginas", <input {...a11y("pages")} inputMode="numeric" className={input} value={values.pages} onChange={(e) => update("pages", e.target.value)} />)}
        {field(
          "shelf",
          "Estantería",
          <select {...a11y("shelf")} className={input} value={values.shelf} onChange={(e) => update("shelf", e.target.value)}>
            <option value="">Elige…</option>
            {SHELF_IDS.map((id) => (
              <option key={id} value={id}>
                {SHELVES[id]}
              </option>
            ))}
          </select>,
        )}
      </div>

      {field(
        "summary",
        `De qué va (${values.summary.trim().length}/400)`,
        <textarea {...a11y("summary")} rows={4} className={input} value={values.summary} onChange={(e) => update("summary", e.target.value)} />,
      )}

      {formError && (
        <p role="alert" className="rounded-md border border-ember/50 bg-ember/10 p-3 text-sm text-ember">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="self-start rounded-md bg-arcane px-5 py-2 font-semibold text-ink hover:bg-gold disabled:opacity-50"
      >
        {pending ? "Registrando…" : "Donar a la biblioteca"}
      </button>
    </form>
  );
}
