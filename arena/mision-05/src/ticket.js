// QR de mentira para la entrada del hero: una rejilla 9x9 con las tres esquinas de un QR real
const SIZE = 9

function isFinder(row, col) {
  // las tres "esquinas" de 3x3 que hacen que se reconozca como QR
  const inCorner = (r, c) => r < 3 && c < 3
  return inCorner(row, col) || inCorner(row, SIZE - 1 - col) || inCorner(SIZE - 1 - row, col)
}

export function renderQr() {
  const qr = document.querySelector('#qr')
  if (!qr) return

  let cells = ''
  for (let row = 0; row < SIZE; row++) {
    for (let col = 0; col < SIZE; col++) {
      const filled = isFinder(row, col) || Math.random() > 0.5
      cells += `<span class="rounded-[2px] ${filled ? 'bg-ink' : ''}"></span>`
    }
  }
  qr.innerHTML = cells
}
