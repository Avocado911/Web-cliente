import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { STATES, taskFormSchema } from "../schemas/tarea.js";
import { crearTarea } from "../services/tareas.js";

function ariaFor(errors, name) {
  return { "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `error-tarea-${name}` : undefined };
}

function FieldError({ errors, name }) {
  if (!errors[name]) return null;
  return <p id={`error-tarea-${name}`} className="error" role="alert">{errors[name].message}</p>;
}

export default function FormularioTarea() {
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(taskFormSchema),
    defaultValues: { titulo: "", responsable: "", estado: "pendiente", horas: "" },
  });

  const crear = useMutation({
    mutationFn: crearTarea,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tareas"] });
      reset(); // se limpia solo cuando el servidor acepta
    },
  });

  return (
    <form onSubmit={handleSubmit((data) => crear.mutate(data))} noValidate>
      <div className="campo">
        <label htmlFor="tarea-titulo">Titulo</label>
        <input id="tarea-titulo" {...ariaFor(errors, "titulo")} {...register("titulo")} />
        <FieldError errors={errors} name="titulo" />
      </div>
      <div className="campo">
        <label htmlFor="tarea-responsable">Responsable</label>
        <input id="tarea-responsable" autoComplete="name" {...ariaFor(errors, "responsable")} {...register("responsable")} />
        <FieldError errors={errors} name="responsable" />
      </div>
      <div className="campo">
        <label htmlFor="tarea-estado">Estado</label>
        <select id="tarea-estado" {...ariaFor(errors, "estado")} {...register("estado")}>
          {STATES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <FieldError errors={errors} name="estado" />
      </div>
      <div className="campo">
        <label htmlFor="tarea-horas">Horas estimadas</label>
        <input id="tarea-horas" type="number" {...ariaFor(errors, "horas")} {...register("horas")} />
        <FieldError errors={errors} name="horas" />
      </div>
      <button disabled={crear.isPending}>{crear.isPending ? "Creando…" : "Crear tarea"}</button>
      {crear.isError && <p role="alert" className="error">No se pudo crear: {crear.error.message}</p>}
      {crear.isSuccess && <p role="status" className="exito">Tarea creada.</p>}
    </form>
  );
}
