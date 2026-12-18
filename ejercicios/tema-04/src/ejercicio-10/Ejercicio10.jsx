import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const API = "https://jsonplaceholder.typicode.com";

async function fetchPosts() {
  const r = await fetch(`${API}/posts?_limit=5`);
  if (!r.ok) throw new Error(`Error HTTP ${r.status}`);
  return r.json();
}

async function createPost(post) {
  const r = await fetch(`${API}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...post, userId: 1 }),
  });
  if (!r.ok) throw new Error(`No se pudo crear el post (HTTP ${r.status})`);
  return r.json();
}

export default function Ejercicio10() {
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: { title: "", body: "" } });

  const posts = useQuery({ queryKey: ["posts"], queryFn: fetchPosts });

  const mutation = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      // marca la query ["posts"] como obsoleta y la vuelve a pedir
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      reset();
    },
  });

  return (
    <section>
      <h2>Crear post con useMutation</h2>
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))} noValidate>
        <div className="campo">
          <label htmlFor="post-title">Titulo</label>
          <input
            id="post-title"
            aria-invalid={!!errors.title}
            aria-describedby={errors.title ? "error-post-title" : undefined}
            {...register("title", { required: "El titulo es obligatorio" })}
          />
          {errors.title && <p id="error-post-title" className="error" role="alert">{errors.title.message}</p>}
        </div>
        <div className="campo">
          <label htmlFor="post-body">Cuerpo</label>
          <textarea
            id="post-body"
            aria-invalid={!!errors.body}
            aria-describedby={errors.body ? "error-post-body" : undefined}
            {...register("body", { required: "El cuerpo es obligatorio" })}
          />
          {errors.body && <p id="error-post-body" className="error" role="alert">{errors.body.message}</p>}
        </div>
        <button disabled={mutation.isPending}>{mutation.isPending ? "Enviando…" : "Crear post"}</button>
        {mutation.isError && <p role="alert" className="error">{mutation.error.message}</p>}
        {mutation.isSuccess && <p role="status" className="exito">Post creado (id {mutation.data.id}).</p>}
      </form>

      <h3>Posts {posts.isFetching && <small>(actualizando…)</small>}</h3>
      <p className="ayuda">jsonplaceholder no guarda lo que envias: el refetch tras invalidar se ve en Network.</p>
      {posts.isPending && <p>Cargando…</p>}
      {posts.isError && <p role="alert">Error: {posts.error.message}</p>}
      <ul>{posts.data?.map((p) => <li key={p.id}>{p.title}</li>)}</ul>
    </section>
  );
}
