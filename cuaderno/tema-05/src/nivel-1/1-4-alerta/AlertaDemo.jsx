import Alerta from './Alerta.jsx'

export default function AlertaDemo() {
  return (
    <section className="mx-auto max-w-xl space-y-4">
      <Alerta tipo="exito" titulo="¡Guardado!">
        Tus cambios se han guardado correctamente.
      </Alerta>
      <Alerta tipo="aviso" titulo="Atención">
        Tu sesión caduca en 5 minutos.
      </Alerta>
      <Alerta tipo="error" titulo="Algo ha fallado">
        No hemos podido conectar con el servidor.
      </Alerta>
    </section>
  )
}
