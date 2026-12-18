import { useEffect, useState } from "react";

// devuelve el valor con retraso: asi no se lanza una peticion por cada tecla
export function useDebounced(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}
