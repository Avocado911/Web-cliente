import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { newTaskSchema } from "../esquemas/tarea.js";
import { crearTarea } from "../servicios/tareas.js";

export default function FormularioTarea() {
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(newTaskSchema),
    defaultValues: { title: "" },
  });

  const crear = useMutation({
    mutationFn: crearTarea,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tareas"] });
      reset();
    },
  });

  return (
    <form onSubmit={handleSubmit((data) => crear.mutate(data))} noValidate>
      <div className="campo">
        <label htmlFor="tarea-title">Nueva tarea</label>
        <input
          id="tarea-title"
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? "error-tarea-title" : undefined}
          {...register("title")}
        />
        {errors.title && <p id="error-tarea-title" className="error" role="alert">{errors.title.message}</p>}
      </div>
      <button disabled={crear.isPending}>{crear.isPending ? "Creando…" : "Anadir tarea"}</button>
      {crear.isError && <p role="alert" className="error">{crear.error.message}</p>}
      {crear.isSuccess && <p role="status" className="exito">Tarea creada.</p>}
    </form>
  );
}
