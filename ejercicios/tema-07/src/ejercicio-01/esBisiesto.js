// un anio es bisiesto si es multiplo de 4, salvo los multiplos de 100 que no lo sean de 400
export function esBisiesto(anio) {
  return (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0
}
