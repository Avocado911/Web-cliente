const API = "https://jsonplaceholder.typicode.com";

// capa de servicios: el unico sitio que sabe de fetch y de la URL
export async function obtenerPosts({ signal } = {}) {
  const response = await fetch(`${API}/posts?_limit=10`, { signal });
  // fetch NO rechaza con un 404 o un 500: hay que mirar response.ok a mano
  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status}`);
  }
  return response.json();
}
