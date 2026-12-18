import { useForm, Controller } from "react-hook-form";
import Select from "react-select";

const OPCIONES = [
  { value: "js", label: "JavaScript" },
  { value: "py", label: "Python" },
  { value: "c", label: "C" },
  { value: "java", label: "Java" },
];

export default function Ejercicio05() {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { alias: "", lenguaje: null } });

  function onSubmit(data) {
    // data.lenguaje es el objeto { value, label } que maneja react-select
    console.log("enviado", data);
    alert(`Lenguaje elegido: ${data.lenguaje.label}`);
  }

  return (
    <section>
      <h2>Controller con react-select</h2>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* el input nativo va con register: Controller solo hace falta donde no hay un input nativo */}
        <div className="campo">
          <label htmlFor="sel-alias">Alias</label>
          <input id="sel-alias" {...register("alias", { required: "El alias es obligatorio" })} />
          {errors.alias && <p className="error">{errors.alias.message}</p>}
        </div>
        <div className="campo">
          <label htmlFor="sel-lenguaje">Lenguaje favorito</label>
          <Controller
            name="lenguaje"
            control={control}
            rules={{ required: "Tienes que elegir una opcion" }}
            render={({ field }) => (
              <Select
                {...field}
                inputId="sel-lenguaje"
                options={OPCIONES}
                placeholder="Elige uno…"
                isClearable
                aria-invalid={!!errors.lenguaje}
                aria-describedby={errors.lenguaje ? "error-lenguaje" : undefined}
              />
            )}
          />
          {errors.lenguaje && (
            <p id="error-lenguaje" className="error" role="alert">
              {errors.lenguaje.message}
            </p>
          )}
        </div>
        <button>Enviar</button>
      </form>
    </section>
  );
}
