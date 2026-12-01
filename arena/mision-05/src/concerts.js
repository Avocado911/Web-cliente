// Cartel de la semana: datos inventados y funciones para pintar tarjetas y filtros
const concerts = [
  { artist: 'Marea Baja', genre: 'Indie', venue: 'Sala El Sótano', area: 'Malasaña', day: 12, month: 'DIC', time: '21:30', price: 18, left: 34, total: 200, cover: 'acid' },
  { artist: 'Kiko Voltio', genre: 'Techno', venue: 'Nave 7', area: 'Matadero', day: 13, month: 'DIC', time: '23:59', price: 22, left: 8, total: 600, cover: 'hot' },
  { artist: 'La Soleá Eléctrica', genre: 'Flamenco', venue: 'Café Berlín', area: 'Ópera', day: 14, month: 'DIC', time: '20:00', price: 15, left: 61, total: 150, cover: 'paper' },
  { artist: 'Niebla Norte', genre: 'Shoegaze', venue: 'Wurlitzer', area: 'Gran Vía', day: 16, month: 'DIC', time: '21:00', price: 12, left: 40, total: 120, cover: 'hot' },
  { artist: 'Trío Baobab', genre: 'Jazz', venue: 'Bogui Jazz', area: 'Chueca', day: 17, month: 'DIC', time: '22:00', price: 16, left: 12, total: 90, cover: 'paper' },
  { artist: 'Los Desahuciados', genre: 'Punk', venue: 'Gruta 77', area: 'Carabanchel', day: 19, month: 'DIC', time: '21:30', price: 10, left: 95, total: 250, cover: 'acid' },
]

// clases de cada portada: asi el color sale de los tokens del tema y no de hex sueltos.
// La portada es igual en los dos temas; el resto de la tarjeta usa tokens semanticos
// (surface, edge, muted, accent) y cambia sola con .dark
const coverStyles = {
  acid: 'bg-acid text-ink',
  hot: 'bg-hot text-ink',
  paper: 'bg-paper text-ink',
}

function concertCard(c) {
  const soldPercent = Math.round(((c.total - c.left) / c.total) * 100)
  const almostGone = c.left / c.total < 0.15

  return `
    <li data-genre="${c.genre}" data-reveal>
      <article class="group flex h-full flex-col overflow-hidden rounded-card border border-edge bg-surface transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-glow">
        <div class="relative flex h-40 items-end justify-between overflow-hidden p-5 ${coverStyles[c.cover]}">
          <span class="absolute -right-4 -bottom-10 font-display text-mega opacity-15 transition duration-500 group-hover:scale-110" aria-hidden="true">${c.artist[0]}</span>
          <p class="font-display text-5xl leading-none">${c.day}<span class="block text-lg">${c.month}</span></p>
          <p class="relative rounded-chip bg-ink px-3 py-1 text-xs font-bold text-paper uppercase">${c.genre}</p>
        </div>
        <div class="flex flex-1 flex-col gap-4 p-6">
          <div>
            <h3 class="font-display text-3xl uppercase transition group-hover:text-accent">${c.artist}</h3>
            <p class="mt-1 text-sm text-muted">${c.venue} · ${c.area} · ${c.time}</p>
          </div>
          <div>
            <div class="flex justify-between text-xs text-muted">
              <span>${almostGone ? '<strong class="text-alert">¡Últimas!</strong>' : 'Vendidas'}</span>
              <span>Quedan ${c.left}</span>
            </div>
            <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-fg/10">
              <div class="h-full rounded-full ${almostGone ? 'bg-hot' : 'bg-acid'}" style="width: ${soldPercent}%"></div>
            </div>
          </div>
          <div class="mt-auto flex items-center justify-between gap-4 border-t border-edge pt-4">
            <p><span class="font-display text-3xl">${c.price + 1} €</span> <span class="text-xs text-muted">(${c.price} + 1)</span></p>
            <a href="#lista" class="rounded-chip bg-acid px-5 py-2.5 text-sm font-bold text-ink transition hover:scale-105">Comprar</a>
          </div>
        </div>
      </article>
    </li>`
}

function filterButton(label, active) {
  return `<button type="button" data-filter="${label}" aria-pressed="${active}"
    class="rounded-chip border border-edge px-4 py-2 text-sm font-bold transition hover:border-accent aria-pressed:border-acid aria-pressed:bg-acid aria-pressed:text-ink">${label}</button>`
}

export function renderConcerts() {
  const list = document.querySelector('#concerts')
  const filters = document.querySelector('#filters')
  if (!list || !filters) return

  list.innerHTML = concerts.map(concertCard).join('')

  // un boton por genero que aparezca en los datos, sin repetir (Set), mas "Todos"
  const genres = ['Todos', ...new Set(concerts.map((c) => c.genre))]
  filters.innerHTML = genres.map((g, i) => filterButton(g, i === 0)).join('')

  // delegacion de eventos: un solo listener en el contenedor en vez de uno por boton
  filters.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]')
    if (!btn) return
    const genre = btn.dataset.filter
    filters.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
    list.querySelectorAll('[data-genre]').forEach((card) => {
      card.hidden = genre !== 'Todos' && card.dataset.genre !== genre
    })
  })
}
