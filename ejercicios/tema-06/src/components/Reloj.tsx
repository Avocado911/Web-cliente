"use client";

import { useEffect, useState } from "react";

// ejercicio 4: unico Client Component. Necesita estado (useState) y un efecto
// (useEffect con setInterval), y los hooks y el temporizador del navegador
// no existen en los Server Components
export default function Reloj() {
  // empieza en null para que servidor y cliente pinten lo mismo (evita desajuste de hidratacion)
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    const first = setTimeout(() => setNow(new Date()), 0);
    // limpieza al desmontar, si no el intervalo seguiria vivo
    return () => {
      clearInterval(id);
      clearTimeout(first);
    };
  }, []);

  return (
    <p className="font-mono text-4xl text-indigo-700">
      {now ? now.toLocaleTimeString("es-ES") : "--:--:--"}
    </p>
  );
}
