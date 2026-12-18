import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

// esquema pequeno: nombre con minimo 2 letras y correo valido
const esquema = z.object({
  nombre: z.string().trim().min(2, 'El nombre debe tener al menos 2 letras'),
  correo: z.string().trim().pipe(z.email('Escribe un correo valido')),
})

export default function FormularioContacto({ onEnviar }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(esquema), defaultValues: { nombre: '', correo: '' } })

  return (
    <form onSubmit={handleSubmit(onEnviar)} noValidate>
      <div>
        <label htmlFor="nombre">Nombre</label>
        <input
          id="nombre"
          aria-invalid={errors.nombre ? 'true' : 'false'}
          aria-describedby={errors.nombre ? 'nombre-error' : undefined}
          {...register('nombre')}
        />
        {errors.nombre && (
          <p id="nombre-error" role="alert">
            {errors.nombre.message}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="correo">Correo</label>
        <input
          id="correo"
          aria-invalid={errors.correo ? 'true' : 'false'}
          aria-describedby={errors.correo ? 'correo-error' : undefined}
          {...register('correo')}
        />
        {errors.correo && (
          <p id="correo-error" role="alert">
            {errors.correo.message}
          </p>
        )}
      </div>
      <button type="submit">Enviar</button>
    </form>
  )
}
