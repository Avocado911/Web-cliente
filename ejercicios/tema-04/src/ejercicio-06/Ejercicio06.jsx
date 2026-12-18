import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../ejercicio-03/esquema.js";

// version blindada del formulario del ejercicio 3 (mismo esquema)
const CAMPOS = [
  { name: "nombre", etiqueta: "Nombre", type: "text", auto: "name" },
  { name: "email", etiqueta: "Email", type: "email", auto: "email", ayuda: "Formato: nombre@ejemplo.com" },
  { name: "edad", etiqueta: "Edad", type: "number", auto: "off" },
  { name: "password", etiqueta: "Contrasena", type: "password", auto: "new-password" },
  { name: "repetir", etiqueta: "Repite la contrasena", type: "password", auto: "new-password" },
];

// orden visual de los campos, para saber cual es "el primero" con error
const ORDEN = CAMPOS.map((c) => c.name).concat("aceptaTerminos");

export default function Ejercicio06() {
  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { nombre: "", email: "", edad: "", password: "", repetir: "", aceptaTerminos: false },
  });

  // RHF ya hace foco en el primer error con shouldFocusError, pero lo dejo explicito con setFocus
  // para que se vea el mecanismo. Se ejecuta tras cada envio fallido.
  function onInvalid(errs) {
    const primero = ORDEN.find((n) => errs[n]);
    if (primero) setFocus(primero);
  }

  async function onSubmit(data) {
    await new Promise((r) => setTimeout(r, 800));
    console.log("registro accesible", data);
    // limpio el formulario tras el exito (isSubmitSuccessful se marca despues de onSubmit)
    reset();
  }

  return (
    <section>
      <h2>Registro accesible</h2>
      <p className="ayuda">Prueba: guarda el raton, envia vacio y navega solo con Tab.</p>
      <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate aria-label="Registro">
        {CAMPOS.map(({ name, etiqueta, type, auto, ayuda }) => {
          const idError = `a11y-error-${name}`;
          const idAyuda = `a11y-ayuda-${name}`;
          const describedBy = [ayuda ? idAyuda : null, errors[name] ? idError : null].filter(Boolean).join(" ");
          return (
            <div className="campo" key={name}>
              <label htmlFor={`a11y-${name}`}>{etiqueta}</label>
              <input
                id={`a11y-${name}`}
                type={type}
                autoComplete={auto}
                aria-invalid={!!errors[name]}
                aria-describedby={describedBy || undefined}
                {...register(name)}
              />
              {ayuda && (
                <span id={idAyuda} className="ayuda">
                  {ayuda}
                </span>
              )}
              {errors[name] && (
                <p id={idError} className="error" role="alert">
                  {errors[name].message}
                </p>
              )}
            </div>
          );
        })}
        <div className="campo">
          <label>
            <input
              type="checkbox"
              aria-invalid={!!errors.aceptaTerminos}
              aria-describedby={errors.aceptaTerminos ? "a11y-error-aceptaTerminos" : undefined}
              {...register("aceptaTerminos")}
            />{" "}
            Acepto los terminos
          </label>
          {errors.aceptaTerminos && (
            <p id="a11y-error-aceptaTerminos" className="error" role="alert">
              {errors.aceptaTerminos.message}
            </p>
          )}
        </div>
        <button disabled={isSubmitting}>{isSubmitting ? "Registrando…" : "Crear cuenta"}</button>
        {/* la region existe siempre en el DOM: asi el lector anuncia el cambio cuando se rellena */}
        <div role="status">{isSubmitSuccessful && <p className="exito">Cuenta creada correctamente.</p>}</div>
      </form>
    </section>
  );
}
