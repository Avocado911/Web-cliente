// calcularEstadisticas de la M3 (arena/mision-03, logica/datos.js), ya arreglada
export function calcularEstadisticas(libros) {
  const conAnio = libros.filter((libro) => libro.anio !== null)
  const conPaginas = libros.filter((libro) => libro.paginas !== null)

  const porDecada = Object.groupBy(conAnio, (libro) => `${Math.floor(libro.anio / 10) * 10}s`)
  const decadas = Object.entries(porDecada)
    .map(([decada, lista]) => ({ decada, total: lista.length }))
    // ARREGLO: ordeno por el numero de la decada ("850s" -> 850), no por el texto,
    // porque como texto "850s" > "1990s" (compara '8' con '1')
    .toSorted((a, b) => Number.parseInt(a.decada, 10) - Number.parseInt(b.decada, 10))

  const totalPaginas = conPaginas.reduce((suma, libro) => suma + libro.paginas, 0)
  const mediaPaginas = conPaginas.length > 0 ? Math.round(totalPaginas / conPaginas.length) : null

  const masAntiguo = conAnio.reduce(
    (antiguo, libro) => (antiguo === null || libro.anio < antiguo.anio ? libro : antiguo),
    null,
  )

  return { total: libros.length, decadas, mediaPaginas, masAntiguo }
}
