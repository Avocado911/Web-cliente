import { anadirVisita, getVisitas, validarVisita } from "@/lib/visitas";

// puerta clasica: API HTTP que se puede consumir desde fuera (curl, otra app)
export async function GET() {
  return Response.json(await getVisitas());
}

export async function POST(request: Request) {
  let body: { autor?: unknown; mensaje?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "JSON no válido" }, { status: 400 });
  }
  const datos = validarVisita(body?.autor, body?.mensaje);
  if (!datos) {
    return Response.json({ error: "autor y mensaje son obligatorios" }, { status: 400 });
  }
  const visita = await anadirVisita(datos.autor, datos.mensaje);
  return Response.json(visita, { status: 201 });
}
