import { describe, expect, it, vi } from 'vitest'
import { reintentar } from './reintentar.js'

describe('reintentar', () => {
  it('si funciona a la primera, se llama una sola vez', async () => {
    const fn = vi.fn().mockResolvedValue('ok')

    await expect(reintentar(fn, 3)).resolves.toBe('ok')
    expect(fn).toHaveBeenCalledTimes(1)
  })

  it('deja de reintentar al primer exito', async () => {
    const fn = vi
      .fn()
      .mockRejectedValueOnce(new Error('fallo 1'))
      .mockRejectedValueOnce(new Error('fallo 2'))
      .mockResolvedValue('ok')

    await expect(reintentar(fn, 5)).resolves.toBe('ok')
    expect(fn).toHaveBeenCalledTimes(3)
  })

  it('si se agotan los intentos re-lanza el ultimo error', async () => {
    const fn = vi
      .fn()
      .mockRejectedValueOnce(new Error('primero'))
      .mockRejectedValueOnce(new Error('segundo'))
      .mockRejectedValueOnce(new Error('ultimo'))

    await expect(reintentar(fn, 3)).rejects.toThrow('ultimo')
    expect(fn).toHaveBeenCalledTimes(3)
  })

  it('se llama exactamente "veces" veces cuando siempre falla', async () => {
    const fn = vi.fn().mockRejectedValue(new Error('siempre'))

    await expect(reintentar(fn, 4)).rejects.toThrow('siempre')
    expect(fn).toHaveBeenCalledTimes(4)
  })

  it('tambien vale una funcion sincrona que lanza', async () => {
    const fn = vi.fn(() => {
      throw new Error('sync')
    })

    await expect(reintentar(fn, 2)).rejects.toThrow('sync')
    expect(fn).toHaveBeenCalledTimes(2)
  })
})
