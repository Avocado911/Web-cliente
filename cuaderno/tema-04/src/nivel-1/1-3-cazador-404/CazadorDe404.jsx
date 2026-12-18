import { useState } from "react";
import { obtenerUsuario, obtenerUsuarioSinComprobar } from "./servicios.js";

export default function CazadorDe404() {
  const [salida, setSalida] = useState("Pulsa un boton.");

  // un unico manejador: recibe la funcion de servicio y el id
  async function probar(funcion, id) {
    setSalida("Cargando…");
    try {
      const usuario = await funcion(id);
      console.log(usuario.name ?? usuario);
      setSalida(`Respuesta: ${JSON.stringify(usuario).slice(0, 200)}`);
    } catch (e) {
      console.error(e);
      setSalida(`Error capturado: ${e.message}`);
    }
  }

  return (
    <section>
      <h2>Cazador de 404</h2>
      <div className="fila">
        <button onClick={() => probar(obtenerUsuario, 1)}>obtenerUsuario(1)</button>
        <button onClick={() => probar(obtenerUsuario, 9999)}>obtenerUsuario(9999)</button>
        <button onClick={() => probar(obtenerUsuarioSinComprobar, 9999)}>Sin comprobar ok (9999)</button>
      </div>
      <p role="status">{salida}</p>
    </section>
  );
}
