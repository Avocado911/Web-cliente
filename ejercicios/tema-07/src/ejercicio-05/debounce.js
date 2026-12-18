// devuelve una version de fn que espera "ms" de silencio antes de ejecutarse;
// cada llamada nueva reinicia la cuenta, asi que solo se ejecuta la ultima
export function debounce(fn, ms) {
  let temporizador

  return (...args) => {
    clearTimeout(temporizador)
    temporizador = setTimeout(() => fn(...args), ms)
  }
}
