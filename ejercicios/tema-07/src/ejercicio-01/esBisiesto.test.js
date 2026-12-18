import { describe, expect, it } from 'vitest'
import { esBisiesto } from './esBisiesto.js'

describe('esBisiesto', () => {
  it('un multiplo de 4 normal es bisiesto', () => {
    expect(esBisiesto(2024)).toBe(true)
  })

  it('un anio que no es multiplo de 4 no es bisiesto', () => {
    expect(esBisiesto(2023)).toBe(false)
  })

  it('un multiplo de 100 que no lo es de 400 no es bisiesto', () => {
    expect(esBisiesto(1900)).toBe(false)
    expect(esBisiesto(2100)).toBe(false)
  })

  it('un multiplo de 400 si es bisiesto', () => {
    expect(esBisiesto(2000)).toBe(true)
    expect(esBisiesto(1600)).toBe(true)
  })
})
