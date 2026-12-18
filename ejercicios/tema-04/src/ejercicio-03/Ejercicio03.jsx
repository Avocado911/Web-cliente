import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "./esquema.js";

// la misma idea que el login, pero las reglas viven en el esquema de Zod
export default function Ejercicio03() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { nombre: "", email: "", edad: "", password: "", repetir: "", aceptaTerminos: false },
  });

  async function onSubmit(data) {
    await new Promise((r) => setTimeout(r, 800));
    // gracias a z.coerce, data.edad ya llega como numero
    console.log("registro", data, typeof data.edad);
    reset();
  }

  const campos = [
    ["nombre", "Nombre", "text", "name"],
    ["email", "Email", "email", "email"],
    ["edad", "Edad", "number", "off"],
    ["password", "Contrasena", "password", "new-password"],
    ["repetir", "Repite la contrasena", "password", "new-password"],
  ];

  return (
    <section>
      <h2>Registro validado con Zod</h2>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {campos.map(([name, etiqueta, type, auto]) => (
          <div className="campo" key={name}>
            <label htmlFor={`reg-${name}`}>{etiqueta}</label>
            <input id={`reg-${name}`} type={type} autoComplete={auto} {...register(name)} />
            {errors[name] && <p className="error">{errors[name].message}</p>}
          </div>
        ))}
        <div className="campo">
          <label>
            <input type="checkbox" {...register("aceptaTerminos")} /> Acepto los terminos
          </label>
          {errors.aceptaTerminos && <p className="error">{errors.aceptaTerminos.message}</p>}
        </div>
        <button disabled={isSubmitting}>{isSubmitting ? "Registrando…" : "Crear cuenta"}</button>
        {isSubmitSuccessful && <p className="exito">Cuenta creada (simulado).</p>}
      </form>
    </section>
  );
}
