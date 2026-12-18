import { createContext, useContext } from "react";

export const TemaContext = createContext({ tema: "claro", alternarTema: () => {} });

export function useTema() {
  return useContext(TemaContext);
}
