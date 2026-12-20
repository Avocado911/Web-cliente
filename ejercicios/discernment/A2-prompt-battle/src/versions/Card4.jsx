export default function ProductCard({
  image,
  alt,
  title,
  description,
  price,
  onAdd,
  width = 640,
  height = 360,
  headingLevel = 'h3',
}) {
  const Heading = headingLevel;
  const formattedPrice = new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
  }).format(price);

  return (
    <article className="w-full overflow-hidden rounded-card border border-transparent bg-ink-50 text-ink-900 shadow-md sm:max-w-xs dark:border-ink-800 dark:bg-ink-900 dark:text-ink-100 dark:shadow-none">
      <img
        src={image}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        className="aspect-video w-full object-cover"
      />
      <div className="flex flex-col gap-3 p-4 sm:p-6">
        <Heading className="text-lg font-semibold">{title}</Heading>
        <p className="line-clamp-2 text-sm text-ink-700 dark:text-ink-300">{description}</p>
        <div className="mt-2 flex items-center justify-between gap-4">
          <span className="text-xl font-bold text-brand-700 dark:text-brand-300">{formattedPrice}</span>
          <button
            type="button"
            onClick={onAdd}
            aria-label={`Añadir ${title} al carrito`}
            className="rounded-control bg-brand-700 px-4 py-2 text-sm font-medium text-ink-50 hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 dark:bg-brand-300 dark:text-ink-950 dark:hover:bg-brand-200 dark:focus-visible:outline-brand-300"
          >
            Añadir
          </button>
        </div>
      </div>
    </article>
  );
}
