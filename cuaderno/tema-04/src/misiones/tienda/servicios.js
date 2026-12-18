// servicios de partida de TiendaLab: la unica capa que conoce la red
const API = "https://dummyjson.com";

async function request(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
  return response.json();
}

// "roto" cambia la URL base para poder comprobar el estado de error sin tocar la red real
function base(roto) {
  return roto ? "https://dummyjson.com/rota" : API;
}

export async function obtenerProductos({ roto = false } = {}) {
  const data = await request(`${base(roto)}/products?limit=12&select=title,price,thumbnail`);
  return data.products;
}

export async function obtenerProducto(id) {
  return request(`${API}/products/${id}`);
}

export async function buscarProductos(texto) {
  const data = await request(`${API}/products/search?q=${encodeURIComponent(texto)}&limit=12&select=title,price,thumbnail`);
  return data.products;
}
