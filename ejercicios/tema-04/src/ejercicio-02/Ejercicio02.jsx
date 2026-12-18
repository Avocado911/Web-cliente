import { useForm } from "react-hook-form";

// login solo con las reglas basicas de register (sin Zod)
export default function Ejercicio02() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { email: "", password: "" } });

  async function onSubmit(data) {
    // simulo la peticion con un retardo para ver isSubmitting en el boton
    await new Promise((r) => setTimeout(r, 1000));
    console.log("login", data);
  }

  return (
    <section>
      <h2>Login con React Hook Form</h2>
      {/* noValidate: la validacion nativa del navegador no pisa mis mensajes */}
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="campo">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            {...register("email", {
              required: "El email es obligatorio",
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Email no valido" },
            })}
          />
          {errors.email && <p className="error">{errors.email.message}</p>}
        </div>
        <div className="campo">
          <label htmlFor="login-password">Contrasena</label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            {...register("password", {
              required: "La contrasena es obligatoria",
              minLength: { value: 8, message: "Minimo 8 caracteres" },
            })}
          />
          {errors.password && <p className="error">{errors.password.message}</p>}
        </div>
        <button disabled={isSubmitting}>{isSubmitting ? "Entrando…" : "Entrar"}</button>
      </form>
    </section>
  );
}
