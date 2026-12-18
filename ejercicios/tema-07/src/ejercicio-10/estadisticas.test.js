import { describe, expect, it } from 'vitest'
import { calcularEstadisticas } from './estadisticas.js'
import { calcularEstadisticas as calcularEstadisticasOriginal } from './estadisticas-original.js'

const libro = (anio, paginas = null) => ({ titulo: `Libro ${anio}`, anio, paginas })

// libros de antes del anio 1000 existen en OpenLibrary (sagas medievales, textos antiguos)
const LIBROS_MEDIEVALES = [libro(1995), libro(850), libro(2003), libro(1203)]

describe('calcularEstadisticas', () => {
  // TEST DE REGRESION: ordena las decadas cronologicamente aunque haya anios de 3 cifras
  it('ordena las decadas por fecha, no como texto ("850s" va antes que "1990s")', () => {
    const { decadas } = calcularEstadisticas(LIBROS_MEDIEVALES)

    expect(decadas.map((d) => d.decada)).toEqual(['850s', '1200s', '1990s', '2000s'])
  })

  it('cuenta los libros de cada decada', () => {
    const { decadas } = calcularEstadisticas([libro(1990), libro(1995), libro(2001)])

    expect(decadas).toEqual([
      { decada: '1990s', total: 2 },
      { decada: '2000s', total: 1 },
    ])
  })

  it('lista vacia: total 0, sin decadas, sin media ni libro mas antiguo', () => {
    expect(calcularEstadisticas([])).toEqual({
      total: 0,
      decadas: [],
      mediaPaginas: null,
      masAntiguo: null,
    })
  })

  it('ignora los libros sin anio en decadas y mas antiguo, pero los cuenta en el total', () => {
    const resultado = calcularEstadisticas([libro(null), libro(1980)])

    expect(resultado.total).toBe(2)
    expect(resultado.decadas).toEqual([{ decada: '1980s', total: 1 }])
    expect(resultado.masAntiguo.anio).toBe(1980)
  })

  it('la media de paginas se redondea e ignora los libros sin paginas', () => {
    const { mediaPaginas } = calcularEstadisticas([libro(1990, 100), libro(1991, 201), libro(1992)])

    expect(mediaPaginas).toBe(151) // (100 + 201) / 2 = 150.5 -> 151
  })

  it('el mas antiguo es el de menor anio', () => {
    const { masAntiguo } = calcularEstadisticas(LIBROS_MEDIEVALES)

    expect(masAntiguo.anio).toBe(850)
  })
})

describe('regresion contra la version original', () => {
  // la version de la M3 falla el mismo test: it.fails deja constancia sin romper la suite
  it.fails('la version original NO ordena bien las decadas (por eso existe el test)', () => {
    const { decadas } = calcularEstadisticasOriginal(LIBROS_MEDIEVALES)

    expect(decadas.map((d) => d.decada)).toEqual(['850s', '1200s', '1990s', '2000s'])
  })
})
