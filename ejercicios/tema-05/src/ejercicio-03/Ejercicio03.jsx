import Card from './Card.jsx'

const PRODUCT = {
  title: 'Auriculares Nimbus',
  description: 'Cancelación de ruido, 30 horas de batería y un sonido que se nota desde la primera canción.',
  price: '89,90 €',
  image: 'https://picsum.photos/seed/nimbus/600/400',
  alt: 'Auriculares sobre una mesa',
}

export default function Ejercicio03() {
  return (
    <section className="flex justify-center">
      <Card product={PRODUCT} />
    </section>
  )
}
