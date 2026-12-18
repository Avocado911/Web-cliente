import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { debounce } from './debounce.js'

describe('debounce', () => {
  // reloj falso: el tiempo solo avanza cuando yo lo digo, ningun test espera de verdad
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('no ejecuta nada antes de que pase el tiempo', () => {
    const fn = vi.fn()
    const retrasada = debounce(fn, 300)

    retrasada()
    vi.advanceTimersByTime(299)

    expect(fn).not.toHaveBeenCalled()
  })

  it('varias llamadas seguidas ejecutan solo la ultima', () => {
    const fn = vi.fn()
    const retrasada = debounce(fn, 300)

    retrasada('a')
    vi.advanceTimersByTime(100)
    retrasada('b')
    vi.advanceTimersByTime(100)
    retrasada('c')
    vi.advanceTimersByTime(300)

    expect(fn).toHaveBeenCalledTimes(1)
    expect(fn).toHaveBeenCalledWith('c')
  })

  it('una llamada posterior a la pausa vuelve a ejecutar', () => {
    const fn = vi.fn()
    const retrasada = debounce(fn, 300)

    retrasada('primera')
    vi.advanceTimersByTime(300)
    retrasada('segunda')
    vi.advanceTimersByTime(300)

    expect(fn).toHaveBeenCalledTimes(2)
    expect(fn).toHaveBeenNthCalledWith(2, 'segunda')
  })
})
