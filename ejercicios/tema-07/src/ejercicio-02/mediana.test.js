import { describe, expect, it } from 'vitest'
import { mediana } from './mediana.js'

// un test por cada caso limite de la lista del README (escrita antes del codigo)
describe('mediana', () => {
  it('array vacio devuelve null', () => {
    expect(mediana([])).toBeNull()
  })

  it('un solo elemento es su propia mediana', () => {
    expect(mediana([7])).toBe(7)
  })

  it('cantidad impar: el elemento central', () => {
    expect(mediana([1, 2, 3])).toBe(2)
  })

  it('cantidad par: la media de los dos centrales', () => {
    expect(mediana([1, 2, 3, 4])).toBe(2.5)
  })

  it('con negativos', () => {
    expect(mediana([-5, -1, -3])).toBe(-3)
    expect(mediana([-4, -2, 2, 4])).toBe(0)
  })

  it('desordenado: ordena numericamente, no como texto', () => {
    expect(mediana([10, 2, 33, 4, 1])).toBe(4)
  })

  it('con repetidos', () => {
    expect(mediana([5, 5, 5, 5])).toBe(5)
  })

  it('con decimales', () => {
    expect(mediana([0.1, 0.2])).toBeCloseTo(0.15)
  })

  it('no modifica el array original', () => {
    const original = [3, 1, 2]
    mediana(original)
    expect(original).toEqual([3, 1, 2])
  })

  it('null o undefined lanzan TypeError', () => {
    expect(() => mediana(null)).toThrow(TypeError)
    expect(() => mediana(undefined)).toThrow(TypeError)
  })
})
