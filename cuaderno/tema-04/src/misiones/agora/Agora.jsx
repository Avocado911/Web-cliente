import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { borrarMensaje, obtenerMensajes, publicarMensaje } from "./servicios.js";

const publishSchema = z.object({
  title: z.string().min(5, "El titulo necesita al menos 5 caracteres"),
  body: z.string().min(10, "El cuerpo necesita al menos 10 caracteres"),
});

function FormularioMensaje() {
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(publishSchema),
    defaultValues: { title: "", body: "" },
  });

  const publicar = useMutation({
    mutationFn: publicarMensaje,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mensajes"] });
      // el reset va en onSuccess y no justo despues de mutate(): mutate es asincrono y, si falla,
      // el usuario perderia lo que habia escrito. Asi solo se limpia cuando el servidor acepta.
      reset();
    },
  });

  return (
    <form onSubmit={handleSubmit((data) => publicar.mutate(data))} noValidate>
      <div className="campo">
        <label htmlFor="agora-title">Titulo</label>
        <input
          id="agora-title"
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? "error-agora-title" : undefined}
          {...register("title")}
        />
        {errors.title && <p id="error-agora-title" className="error" role="alert">{errors.title.message}</p>}
      </div>
      <div className="campo">
        <label htmlFor="agora-body">Mensaje</label>
        <textarea
          id="agora-body"
          rows={3}
          aria-invalid={!!errors.body}
          aria-describedby={errors.body ? "error-agora-body" : undefined}
          {...register("body")}
        />
        {errors.body && <p id="error-agora-body" className="error" role="alert">{errors.body.message}</p>}
      </div>
      <button disabled={publicar.isPending}>{publicar.isPending ? "Publicando…" : "Publicar"}</button>
      {publicar.isError && <p role="alert" className="error">No se pudo publicar: {publicar.error.message}</p>}
      {publicar.isSuccess && <p role="status" className="exito">¡Mensaje publicado!</p>}
    </form>
  );
}

function Muro({ saboteado }) {
  const queryClient = useQueryClient();
  const { data, isPending, isError, error, isFetching } = useQuery({
    queryKey: ["mensajes", { saboteado }],
    queryFn: () => obtenerMensajes({ saboteado }),
    // con el esquema roto no quiero esperar ~7 s de reintentos; en condiciones normales, los de por defecto
    retry: saboteado ? false : 3,
  });

  const borrar = useMutation({
    mutationFn: borrarMensaje,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["mensajes"] }),
  });

  if (isPending) return <p>Cargando el muro…</p>;
  if (isError) {
    return (
      <p role="alert" className="error">
        El muro no se pudo cargar: {error.issues ? "la respuesta del servidor no cumple el esquema" : error.message}
      </p>
    );
  }
  if (data.length === 0) return <p>El muro esta vacio.</p>;

  return (
    <>
      <div role="status">{isFetching && <p className="ayuda">Actualizando…</p>}</div>
      {borrar.isError && <p role="alert" className="error">No se pudo borrar: {borrar.error.message}</p>}
      {data.map((m) => {
        const borrandoEste = borrar.isPending && borrar.variables === m.id;
        return (
          <article className="tarjeta" key={m.id}>
            <h3>{m.title}</h3>
            <p>{m.body}</p>
            <button onClick={() => borrar.mutate(m.id)} disabled={borrandoEste} aria-label={`Borrar ${m.title}`}>
              {borrandoEste ? "Borrando…" : "🗑️"}
            </button>
          </article>
        );
      })}
    </>
  );
}

export default function Agora() {
  const [saboteado, setSaboteado] = useState(false);
  return (
    <section>
      <h2>Agora · muro de mensajes</h2>
      <FormularioMensaje />
      <label>
        <input type="checkbox" checked={saboteado} onChange={(e) => setSaboteado(e.target.checked)} /> Sabotear el esquema (id: z.string())
      </label>
      <p className="ayuda">jsonplaceholder simula las escrituras (responde id 101 y no persiste): lo importante es ver mutacion → invalidacion → refetch en Network.</p>
      <Muro saboteado={saboteado} />
    </section>
  );
}
