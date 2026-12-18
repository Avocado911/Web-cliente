const EMOJIS = ["🚀", "🪐", "👾", "🌙", "⭐", "☄️", "🛰️", "🔭"];

// mezcla sin tocar EMOJIS: se construye un array nuevo y se ordena ese
function crearMazo() {
  return [...EMOJIS, ...EMOJIS]
    .map((emoji) => ({ emoji, orden: Math.random() }))
    .sort((a, b) => a.orden - b.orden)
    .map(({ emoji }, i) => ({ id: i, emoji, resuelta: false }));
}

export function crearEstadoInicial() {
  return { cartas: crearMazo(), destapadas: [], movimientos: 0, segundos: 0 };
}

export function reducer(estado, accion) {
  switch (accion.tipo) {
    case "destapar": {
      const carta = estado.cartas.find((c) => c.id === accion.id);
      // no se puede destapar con dos ya abiertas, una resuelta o la misma dos veces
      if (estado.destapadas.length >= 2 || carta.resuelta || estado.destapadas.includes(carta.id)) {
        return estado;
      }
      const destapadas = [...estado.destapadas, carta.id];
      // el movimiento cuenta al destapar la segunda carta
      return { ...estado, destapadas, movimientos: destapadas.length === 2 ? estado.movimientos + 1 : estado.movimientos };
    }
    case "resolverTurno": {
      const [a, b] = estado.destapadas;
      const coinciden = estado.cartas.find((c) => c.id === a).emoji === estado.cartas.find((c) => c.id === b).emoji;
      const cartas = coinciden ? estado.cartas.map((c) => (c.id === a || c.id === b ? { ...c, resuelta: true } : c)) : estado.cartas;
      return { ...estado, cartas, destapadas: [] };
    }
    case "tic":
      return { ...estado, segundos: estado.segundos + 1 };
    case "reiniciar":
      return crearEstadoInicial();
    default:
      return estado;
  }
}
