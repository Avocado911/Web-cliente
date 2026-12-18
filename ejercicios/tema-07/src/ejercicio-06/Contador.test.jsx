import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Contador from './Contador.jsx'
import ContadorConBug from './ContadorConBug.jsx'

describe('Contador', () => {
  it('empieza en 0', () => {
    render(<Contador />)
    expect(screen.getByText('Cuenta: 0')).toBeInTheDocument()
  })

  it('un clic en "+1" sube la cuenta a 1', async () => {
    const user = userEvent.setup()
    render(<Contador />)

    await user.click(screen.getByRole('button', { name: '+1' }))

    expect(screen.getByText('Cuenta: 1')).toBeInTheDocument()
  })

  it('"+3" sube exactamente 3', async () => {
    const user = userEvent.setup()
    render(<Contador />)

    await user.click(screen.getByRole('button', { name: '+3' }))

    expect(screen.getByText('Cuenta: 3')).toBeInTheDocument()
  })

  it('dos clics en "+3" suben 6', async () => {
    const user = userEvent.setup()
    render(<Contador />)

    await user.click(screen.getByRole('button', { name: '+3' }))
    await user.click(screen.getByRole('button', { name: '+3' }))

    expect(screen.getByText('Cuenta: 6')).toBeInTheDocument()
  })
})

describe('ContadorConBug (instantanea)', () => {
  // it.fails: el test "debe fallar" y asi la suite queda en verde. Si algun dia el
  // componente se arreglase, este test pasaria a rojo avisando de que ya no hace falta
  it.fails('el mismo test de "+3" CAZA el bug: solo sube 1 en vez de 3', async () => {
    const user = userEvent.setup()
    render(<ContadorConBug />)

    await user.click(screen.getByRole('button', { name: '+3' }))

    expect(screen.getByText('Cuenta: 3')).toBeInTheDocument()
  })

  it('y confirma lo que pasa de verdad: se queda en 1', async () => {
    const user = userEvent.setup()
    render(<ContadorConBug />)

    await user.click(screen.getByRole('button', { name: '+3' }))

    expect(screen.getByText('Cuenta: 1')).toBeInTheDocument()
  })
})
