// agrupa alumnos por su nivel: [{ nombre, nivel }] -> { nivel: [alumnos] }
export function agruparPorNivel(alumnos) {
  const grupos = {}
  for (const alumno of alumnos) {
    // si el nivel aun no existe creo su array; luego anado al final
    grupos[alumno.nivel] = grupos[alumno.nivel] ?? []
    grupos[alumno.nivel].push(alumno)
  }
  return grupos
}
