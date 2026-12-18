import { useState } from "react";

const API = "https://jsonplaceholder.typicode.com";

// 1.4: no hay logica nueva, solo dos peticiones para inspeccionarlas en DevTools > Network
export default function Autopsia() {
  const [estado, setEstado] = useState("Abre DevTools → Network → filtro Fetch/XHR y pulsa un boton.");

  async function lanzar(ruta) {
    // fetch deja pasar el 404 como respuesta normal: solo anoto el status
    const respuesta = await fetch(`${API}${ruta}`);
    setEstado(`GET ${ruta} → ${respuesta.status} ${respuesta.statusText}`);
  }

  return (
    <section>
      <h2>Autopsia en DevTools</h2>
      <div className="fila">
        <button onClick={() => lanzar("/users/1")}>Peticion correcta (/users/1)</button>
        <button onClick={() => lanzar("/users/9999")}>Peticion que falla (/users/9999)</button>
      </div>
      <p role="status">{estado}</p>
    </section>
  );
}
