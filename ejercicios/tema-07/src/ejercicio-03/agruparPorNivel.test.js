import { describe, expect, it } from 'vitest'
import { agruparPorNivel } from './agruparPorNivel.js'

const ana = { nombre: 'Ana', nivel: 'A' }
const luis = { nombre: 'Luis', nivel: 'B' }
const eva = { nombre: 'Eva', nivel: 'A' }

describe('agruparPorNivel', () => {
  it('agrupa por nivel conservando el orden', () => {
    expect(agruparPorNivel([ana, luis, eva])).toEqual({ A: [ana, eva], B: [luis] })
  })

  it('sin alumnos devuelve un objeto vacio', () => {
    expect(agruparPorNivel([])).toEqual({})
  })

  // la prediccion escrita esta en el README: toBe compara referencia, toEqual compara valor
  it('toBe contra un objeto equivalente FALLA (otra referencia)', () => {
    const resultado = agruparPorNivel([ana])
    // lo compruebo con .not para dejar la suite en verde y a la vez demostrar la prediccion
    expect(resultado).not.toBe({ A: [ana] })
  })

  it('toEqual contra un objeto equivalente PASA (mismo valor)', () => {
    expect(agruparPorNivel([ana])).toEqual({ A: [ana] })
  })

  it('toBe si pasa con la misma referencia: los alumnos no se copian', () => {
    const resultado = agruparPorNivel([ana])
    expect(resultado.A[0]).toBe(ana)
  })
})
