// copia de calcularEstadisticas tal y como estaba en la M3 (arena/mision-03, logica/datos.js)
// con el bug de la regresion: ordena las decadas como TEXTO. Se conserva solo para
// poder demostrar que el test de regresion la caza (ver estadisticas.test.js)
export function calcularEstadisticas(libros) {
  const conAnio = libros.filter((libro) => libro.anio !== null)
  const conPaginas = libros.filter((libro) => libro.paginas !== null)

  const porDecada = Object.groupBy(conAnio, (libro) => `${Math.floor(libro.anio / 10) * 10}s`)
  const decadas = Object.entries(porDecada)
    .map(([decada, lista]) => ({ decada, total: lista.length }))
    .toSorted((a, b) => a.decada.localeCompare(b.decada))

  const totalPaginas = conPaginas.reduce((suma, libro) => suma + libro.paginas, 0)
  const mediaPaginas = conPaginas.length > 0 ? Math.round(totalPaginas / conPaginas.length) : null

  const masAntiguo = conAnio.reduce(
    (antiguo, libro) => (antiguo === null || libro.anio < antiguo.anio ? libro : antiguo),
    null,
  )

  return { total: libros.length, decadas, mediaPaginas, masAntiguo }
}
