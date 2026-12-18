// mediana de un array de numeros
// - vacio -> null (no hay valor central)
// - null o undefined o algo que no es array -> TypeError
// - no modifica el array que recibe
export function mediana(numeros) {
  if (!Array.isArray(numeros)) {
    throw new TypeError('mediana espera un array de numeros')
  }
  if (numeros.length === 0) {
    return null
  }

  // copio antes de ordenar: sort modifica el original y eso seria un efecto secundario
  const ordenados = [...numeros].sort((a, b) => a - b)
  const medio = Math.floor(ordenados.length / 2)

  if (ordenados.length % 2 === 1) {
    return ordenados[medio]
  }
  return (ordenados[medio - 1] + ordenados[medio]) / 2
}
