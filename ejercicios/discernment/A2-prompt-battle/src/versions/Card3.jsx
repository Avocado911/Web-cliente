export default function ProductCard({
  image,
  alt,
  title,
  description,
  price,
  onAdd,
}) {
  return (
    <article className="w-full max-w-sm overflow-hidden rounded-card bg-white text-gray-900 shadow-md dark:bg-gray-900 dark:text-gray-100">
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="aspect-video w-full object-cover"
      />

      <div className="flex flex-col gap-3 p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>

        <p className="line-clamp-2 text-sm text-gray-600 dark:text-gray-300">
          {description}
        </p>

        <div className="mt-2 flex items-center justify-between gap-4">
          <span className="text-xl font-bold text-brand-700 dark:text-brand-300">
            {price}
          </span>

          <button
            type="button"
            onClick={onAdd}
            className="rounded-card bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 dark:bg-brand-400 dark:text-gray-900 dark:hover:bg-brand-300 dark:focus-visible:outline-brand-300"
          >
            Añadir
          </button>
        </div>
      </div>
    </article>
  );
}
