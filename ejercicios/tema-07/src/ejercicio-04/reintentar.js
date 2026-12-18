// ejecuta fn; si lanza, reintenta hasta agotar "veces" intentos en total.
// Si todos fallan, re-lanza el ultimo error. Funciona con fn sincrona o asincrona.
export async function reintentar(fn, veces) {
  let ultimoError
  for (let intento = 1; intento <= veces; intento++) {
    try {
      return await fn()
    } catch (error) {
      ultimoError = error
    }
  }
  throw ultimoError
}
