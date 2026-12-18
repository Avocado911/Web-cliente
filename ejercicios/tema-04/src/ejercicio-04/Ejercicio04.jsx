import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const CATEGORIAS = ["Electronica", "Hogar", "Deporte", "Libros"];
const ETIQUETAS = ["nuevo", "oferta", "ecologico", "envio-gratis"];

const valoresIniciales = { nombre: "", categoria: "", etiquetas: [], precio: "" };

export default function Ejercicio04() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: valoresIniciales });
  const [exito, setExito] = useState(false);

  // el mensaje se oculta solo a los 3 s; la limpieza evita un setState tras desmontar
  useEffect(() => {
    if (!exito) return;
    const temporizador = setTimeout(() => setExito(false), 3000);
    return () => clearTimeout(temporizador);
  }, [exito]);

  async function onSubmit(data) {
    await new Promise((r) => setTimeout(r, 800));
    console.log("producto", data);
    reset(); // vuelve a defaultValues
    setExito(true);
  }

  return (
    <section>
      <h2>Alta de producto</h2>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="campo">
          <label htmlFor="prod-nombre">Nombre</label>
          <input id="prod-nombre" {...register("nombre", { required: "El nombre es obligatorio" })} />
          {errors.nombre && <p className="error">{errors.nombre.message}</p>}
        </div>
        <div className="campo">
          <label htmlFor="prod-precio">Precio (€)</label>
          <input
            id="prod-precio"
            type="number"
            step="0.01"
            {...register("precio", { required: "El precio es obligatorio", min: { value: 0.01, message: "Debe ser mayor que 0" } })}
          />
          {errors.precio && <p className="error">{errors.precio.message}</p>}
        </div>
        <div className="campo">
          <label htmlFor="prod-categoria">Categoria</label>
          <select id="prod-categoria" {...register("categoria", { required: "Elige una categoria" })}>
            <option value="">— elige —</option>
            {CATEGORIAS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.categoria && <p className="error">{errors.categoria.message}</p>}
        </div>
        <fieldset>
          <legend>Etiquetas</legend>
          {/* mismo register para todos los checkbox: RHF devuelve un array con los value marcados */}
          {ETIQUETAS.map((t) => (
            <label key={t} style={{ display: "block" }}>
              <input type="checkbox" value={t} {...register("etiquetas")} /> {t}
            </label>
          ))}
        </fieldset>
        <button disabled={isSubmitting}>{isSubmitting ? "Guardando…" : "Dar de alta"}</button>
        <div role="status">{exito && <p className="exito">¡Producto guardado!</p>}</div>
      </form>
    </section>
  );
}
