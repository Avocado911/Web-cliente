import { describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FormularioContacto from './FormularioContacto.jsx'

describe('FormularioContacto', () => {
  it('enviar vacio muestra errores accesibles y no llama al callback', async () => {
    const user = userEvent.setup()
    const onEnviar = vi.fn()
    render(<FormularioContacto onEnviar={onEnviar} />)

    await user.click(screen.getByRole('button', { name: 'Enviar' }))

    // la validacion de RHF es asincrona: findByText espera a que aparezca
    expect(await screen.findByText('El nombre debe tener al menos 2 letras')).toBeInTheDocument()
    expect(screen.getByText('Escribe un correo valido')).toBeInTheDocument()
    expect(screen.getByLabelText('Nombre')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText('Nombre')).toHaveAccessibleDescription(
      'El nombre debe tener al menos 2 letras',
    )
    expect(onEnviar).not.toHaveBeenCalled()
  })

  it('corregir un campo hace desaparecer su error', async () => {
    const user = userEvent.setup()
    render(<FormularioContacto onEnviar={vi.fn()} />)
    await user.click(screen.getByRole('button', { name: 'Enviar' }))
    await screen.findByText('El nombre debe tener al menos 2 letras')

    await user.type(screen.getByLabelText('Nombre'), 'Ana')

    await waitFor(() => {
      expect(screen.queryByText('El nombre debe tener al menos 2 letras')).not.toBeInTheDocument()
    })
    // el otro campo sigue mal y conserva su error
    expect(screen.getByText('Escribe un correo valido')).toBeInTheDocument()
  })

  it('un correo mal escrito da su error', async () => {
    const user = userEvent.setup()
    render(<FormularioContacto onEnviar={vi.fn()} />)

    await user.type(screen.getByLabelText('Nombre'), 'Ana')
    await user.type(screen.getByLabelText('Correo'), 'esto-no-es-un-correo')
    await user.click(screen.getByRole('button', { name: 'Enviar' }))

    expect(await screen.findByText('Escribe un correo valido')).toBeInTheDocument()
  })

  it('el envio valido entrega los datos correctos al callback', async () => {
    const user = userEvent.setup()
    const onEnviar = vi.fn()
    render(<FormularioContacto onEnviar={onEnviar} />)

    await user.type(screen.getByLabelText('Nombre'), '  Ana Lopez ')
    await user.type(screen.getByLabelText('Correo'), 'ana@correo.es')
    await user.click(screen.getByRole('button', { name: 'Enviar' }))

    await waitFor(() => expect(onEnviar).toHaveBeenCalledTimes(1))
    // el primer argumento son los datos ya limpios por el esquema (trim)
    expect(onEnviar.mock.calls[0][0]).toEqual({ nombre: 'Ana Lopez', correo: 'ana@correo.es' })
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
