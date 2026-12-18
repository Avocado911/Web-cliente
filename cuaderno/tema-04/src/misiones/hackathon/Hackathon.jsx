import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LANGUAGES, LEVELS, registrationSchema } from "./esquema.js";

const defaultValues = {
  nombre: "",
  email: "",
  nivel: "",
  lenguajes: [], // array desde el principio para que los checkbox lo rellenen
  github: "",
  tallaCamiseta: "",
  aceptaNormas: false,
};

// ayuda para no repetir los atributos aria en cada campo
function ariaFor(errors, name) {
  return {
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `error-hack-${name}` : undefined,
  };
}

function FieldError({ errors, name }) {
  if (!errors[name]) return null;
  return (
    <p id={`error-hack-${name}`} className="error" role="alert">
      {errors[name].message}
    </p>
  );
}

export default function Hackathon() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(registrationSchema), defaultValues });
  const [enviado, setEnviado] = useState(false);

  // reto extra: contador en vivo. watch SI re-renderiza el formulario en cada tecla (precio de pedir el valor en vivo)
  const nombre = watch("nombre");

  useEffect(() => {
    if (!enviado) return;
    const t = setTimeout(() => setEnviado(false), 4000);
    return () => clearTimeout(t);
  }, [enviado]);

  async function onSubmit(data) {
    await new Promise((r) => setTimeout(r, 1000));
    console.log("inscripcion", data);
    reset(); // deja el formulario limpio
    setEnviado(true);
  }

  return (
    <section>
      <h2>Inscripcion a HackU-tad 2026</h2>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="campo">
          <label htmlFor="hack-nombre">Nombre</label>
          <input id="hack-nombre" autoComplete="name" {...ariaFor(errors, "nombre")} {...register("nombre")} />
          <span className="ayuda">{nombre.length} caracteres</span>
          <FieldError errors={errors} name="nombre" />
        </div>
        <div className="campo">
          <label htmlFor="hack-email">Email</label>
          <input id="hack-email" type="email" autoComplete="email" {...ariaFor(errors, "email")} {...register("email")} />
          <FieldError errors={errors} name="email" />
        </div>
        <div className="campo">
          <label htmlFor="hack-nivel">Nivel</label>
          <select id="hack-nivel" {...ariaFor(errors, "nivel")} {...register("nivel")}>
            <option value="">— elige —</option>
            {LEVELS.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          <FieldError errors={errors} name="nivel" />
        </div>
        <fieldset aria-describedby={errors.lenguajes ? "error-hack-lenguajes" : undefined}>
          <legend>Lenguajes</legend>
          {LANGUAGES.map((l) => (
            <label key={l} style={{ display: "block" }}>
              <input type="checkbox" value={l} {...register("lenguajes")} /> {l}
            </label>
          ))}
          <FieldError errors={errors} name="lenguajes" />
        </fieldset>
        <div className="campo">
          <label htmlFor="hack-github">GitHub (obligatorio si nivel avanzada)</label>
          <input id="hack-github" type="url" placeholder="https://github.com/usuario" {...ariaFor(errors, "github")} {...register("github")} />
          <FieldError errors={errors} name="github" />
        </div>
        <div className="campo">
          <label htmlFor="hack-talla">Talla de camiseta</label>
          <select id="hack-talla" {...ariaFor(errors, "tallaCamiseta")} {...register("tallaCamiseta")}>
            <option value="">— elige —</option>
            {["S", "M", "L", "XL"].map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <FieldError errors={errors} name="tallaCamiseta" />
        </div>
        <div className="campo">
          <label>
            <input type="checkbox" {...ariaFor(errors, "aceptaNormas")} {...register("aceptaNormas")} /> Acepto las normas
          </label>
          <FieldError errors={errors} name="aceptaNormas" />
        </div>
        <button disabled={isSubmitting}>{isSubmitting ? "Enviando…" : "Inscribirme"}</button>
        <div role="status">{enviado && <p className="exito">¡Inscripcion recibida! 🎉</p>}</div>
      </form>
    </section>
  );
}
