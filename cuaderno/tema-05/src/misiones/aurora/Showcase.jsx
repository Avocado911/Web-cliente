import { useState } from 'react'
import Badge from './Badge.jsx'
import Boton from './Boton.jsx'
import Card from './Card.jsx'
import Input from './Input.jsx'

// showcase: todas las variantes, como la documentacion de una libreria
export default function Showcase() {
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const emailError = email && !email.includes('@') ? 'Introduce un correo válido' : ''

  function fakeSave() {
    setLoading(true)
    setTimeout(() => setLoading(false), 1500)
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <header>
        <h2 className="font-display text-aurora-700 dark:text-aurora-300 text-4xl font-bold">Aurora UI</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Mini sistema de diseño: Boton, Badge, Card e Input.</p>
      </header>

      <Card>
        <h3 className="font-display text-xl font-semibold">Boton · variantes</h3>
        <div className="mt-4 flex flex-wrap gap-3">
          <Boton>Sólido</Boton>
          <Boton variante="contorno">Contorno</Boton>
          <Boton variante="fantasma">Fantasma</Boton>
          <Boton variante="peligro">Peligro</Boton>
          <Boton disabled>Deshabilitado</Boton>
        </div>
        <h3 className="font-display mt-6 text-xl font-semibold">Boton · tamaños</h3>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Boton size="sm">Pequeño</Boton>
          <Boton size="md">Mediano</Boton>
          <Boton size="lg">Grande</Boton>
        </div>
        <h3 className="font-display mt-6 text-xl font-semibold">Boton · className y estado cargando</h3>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {/* px-8 sustituye al px-4 base y rounded-none al rounded-lg gracias a cn() */}
          <Boton className="px-8">px-8</Boton>
          <Boton className="rounded-none">rounded-none</Boton>
          <Boton loading={loading} onClick={fakeSave}>
            {loading ? 'Guardando…' : 'Guardar'}
          </Boton>
        </div>
      </Card>

      <Card>
        <h3 className="font-display text-xl font-semibold">Badge</h3>
        <div className="mt-4 flex flex-wrap gap-3">
          <Badge>Aurora</Badge>
          <Badge color="exito">Éxito</Badge>
          <Badge color="aviso">Aviso</Badge>
          <Badge color="error">Error</Badge>
        </div>
      </Card>

      <div className="grid gap-6 sm:grid-cols-2">
        <Card>
          <h3 className="font-display text-xl font-semibold">Card</h3>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Usa rounded-card del @theme.</p>
        </Card>
        {/* rounded-none sobrescribe el rounded-card base */}
        <Card className="rounded-none">
          <h3 className="font-display text-xl font-semibold">Card sin radio</h3>
          <p className="mt-2 text-slate-600 dark:text-slate-300">className=&quot;rounded-none&quot; gana al token.</p>
        </Card>
      </div>

      <Card>
        <h3 className="font-display text-xl font-semibold">Input</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Input label="Nombre" placeholder="Tu nombre" />
          <Input
            label="Correo"
            placeholder="tu@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={emailError}
          />
          <Input label="Deshabilitado" placeholder="No editable" disabled />
        </div>
      </Card>
    </div>
  )
}
