const API = "https://jsonplaceholder.typicode.com";

// 1.3: GET de un usuario comprobando response.ok
export async function obtenerUsuario(id) {
  const respuesta = await fetch(`${API}/users/${id}`);
  // fetch solo rechaza ante fallos de red; un 404 o un 500 llega como respuesta "normal"
  if (!respuesta.ok) {
    throw new Error(`Error HTTP: ${respuesta.status}`);
  }
  return respuesta.json();
}

// version SIN la comprobacion de ok, solo para ver por que es peor (parte 3 del ejercicio)
export async function obtenerUsuarioSinComprobar(id) {
  const respuesta = await fetch(`${API}/users/${id}`);
  return respuesta.json();
}
