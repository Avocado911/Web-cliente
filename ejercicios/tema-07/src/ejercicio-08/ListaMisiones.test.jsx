import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import ListaMisiones from './ListaMisiones.jsx'

describe('ListaMisiones', () => {
  // restauro lo que haya cambiado: ningun stub se escapa al test siguiente
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('carga -> muestra las misiones', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          { id: 1, titulo: 'Mision uno' },
          { id: 2, titulo: 'Mision dos' },
        ],
      }),
    )

    render(<ListaMisiones />)

    // primero el estado de carga, que es sincrono
    expect(screen.getByText('Cargando…')).toBeInTheDocument()
    // luego findBy espera a que aparezcan los datos
    expect(await screen.findByText('Mision uno')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.queryByText('Cargando…')).not.toBeInTheDocument()
  })

  it('carga -> error del servidor (ok: false)', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }))

    render(<ListaMisiones />)

    expect(await screen.findByRole('alert')).toHaveTextContent('Error: HTTP 500')
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
  })

  it('error de red (la promesa se rechaza)', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Network down')))

    render(<ListaMisiones />)

    expect(await screen.findByRole('alert')).toHaveTextContent('Error: Network down')
  })

  it('pide la url correcta', async () => {
    const fetchFalso = vi.fn().mockResolvedValue({ ok: true, json: async () => [] })
    vi.stubGlobal('fetch', fetchFalso)

    render(<ListaMisiones />)
    await screen.findByRole('list')

    expect(fetchFalso).toHaveBeenCalledWith('/api/misiones')
  })
})
