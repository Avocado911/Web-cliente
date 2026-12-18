import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ListaTareas from './ListaTareas.jsx'

// ayuda: escribe una tarea y pulsa "Anadir"
async function anadirTarea(user, texto) {
  await user.type(screen.getByLabelText('Nueva tarea'), texto)
  await user.click(screen.getByRole('button', { name: 'Anadir' }))
}

describe('ListaTareas', () => {
  it('al principio no hay tareas', () => {
    render(<ListaTareas />)
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
  })

  it('anadir una tarea la muestra y vacia el campo', async () => {
    const user = userEvent.setup()
    render(<ListaTareas />)

    await anadirTarea(user, 'Estudiar Vitest')

    expect(screen.getByRole('listitem')).toHaveTextContent('Estudiar Vitest')
    expect(screen.getByLabelText('Nueva tarea')).toHaveValue('')
  })

  it('no anade tareas vacias', async () => {
    const user = userEvent.setup()
    render(<ListaTareas />)

    await user.click(screen.getByRole('button', { name: 'Anadir' }))

    expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
  })

  it('completar una tarea la marca', async () => {
    const user = userEvent.setup()
    render(<ListaTareas />)
    await anadirTarea(user, 'Hacer la compra')

    const casilla = screen.getByRole('checkbox', { name: 'Hacer la compra' })
    expect(casilla).not.toBeChecked()

    await user.click(casilla)

    expect(casilla).toBeChecked()
  })

  it('completar una tarea no toca las demas', async () => {
    const user = userEvent.setup()
    render(<ListaTareas />)
    await anadirTarea(user, 'Una')
    await anadirTarea(user, 'Otra')

    await user.click(screen.getByRole('checkbox', { name: 'Una' }))

    expect(screen.getByRole('checkbox', { name: 'Una' })).toBeChecked()
    expect(screen.getByRole('checkbox', { name: 'Otra' })).not.toBeChecked()
  })

  it('borrar una tarea la quita y deja las demas', async () => {
    const user = userEvent.setup()
    render(<ListaTareas />)
    await anadirTarea(user, 'Primera')
    await anadirTarea(user, 'Segunda')

    await user.click(screen.getByRole('button', { name: 'Borrar Primera' }))

    expect(screen.queryByText('Primera')).not.toBeInTheDocument()
    expect(screen.getByText('Segunda')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
  })
})
