import { useForm } from "react-hook-form";
import { useState } from "react";

// 1.2 solo con reglas de register, sin Zod
export default function Newsletter() {
  // el console.log("render") sirve para el experimento: teclear en el formulario NO lo dispara
  console.log("render Newsletter");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { alias: "", email: "" } });

  async function onSubmit(data) {
    console.log(data);
    await new Promise((r) => setTimeout(r, 1000));
  }

  return (
    <section>
      <h2>Alta en la newsletter (register)</h2>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="campo">
          <label htmlFor="nl-alias">Alias</label>
          <input
            id="nl-alias"
            autoComplete="nickname"
            aria-invalid={!!errors.alias}
            aria-describedby={errors.alias ? "error-nl-alias" : undefined}
            {...register("alias", {
              required: "El alias es obligatorio",
              minLength: { value: 3, message: "Minimo 3 caracteres" },
            })}
          />
          {errors.alias && <p id="error-nl-alias" className="error" role="alert">{errors.alias.message}</p>}
        </div>
        <div className="campo">
          <label htmlFor="nl-email">Email</label>
          <input
            id="nl-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "error-nl-email" : undefined}
            {...register("email", {
              required: "El email es obligatorio",
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Email no valido" },
            })}
          />
          {errors.email && <p id="error-nl-email" className="error" role="alert">{errors.email.message}</p>}
        </div>
        <button disabled={isSubmitting}>{isSubmitting ? "Enviando…" : "Suscribirme"}</button>
      </form>
      <Comparacion />
    </section>
  );
}

// input controlado para comparar: aqui cada tecla SI vuelve a renderizar el componente
function Comparacion() {
  console.log("render Comparacion (controlado)");
  const [texto, setTexto] = useState("");
  return (
    <div className="tarjeta">
      <label htmlFor="nl-controlado">Input controlado (para comparar renders)</label>
      <input id="nl-controlado" value={texto} onChange={(e) => setTexto(e.target.value)} />
    </div>
  );
}
