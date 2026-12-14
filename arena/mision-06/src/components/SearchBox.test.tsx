// @vitest-environment jsdom
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import SearchBox from "./SearchBox";

const replace = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
  usePathname: () => "/libros",
}));

// reloj falso: el debounce de 300 ms se avanza a mano, sin esperas reales.
// shouldAdvanceTime: deja correr el reloj lo justo para los setTimeout(0)
// internos de Testing Library; si no, el await de user-event no vuelve nunca
beforeEach(() => {
  replace.mockClear();
  vi.useFakeTimers({ shouldAdvanceTime: true });
});
afterEach(() => vi.useRealTimers());

describe("SearchBox", () => {
  it("al montarse no pide nada: ya estamos en esa URL", () => {
    render(<SearchBox initialQuery="dune" initialSort="titulo" />);
    act(() => vi.advanceTimersByTime(1000));
    expect(replace).not.toHaveBeenCalled();
  });

  it("espera a que se deje de escribir y pide una sola vez", async () => {
    const user = userEvent.setup({ advanceTimers: (ms) => vi.advanceTimersByTime(ms) });
    render(<SearchBox initialQuery="" initialSort="titulo" shelf="gotico" />);

    await user.type(screen.getByRole("searchbox"), "drac");
    expect(replace).not.toHaveBeenCalled(); // aun no han pasado 300 ms
    act(() => vi.advanceTimersByTime(300));

    expect(replace).toHaveBeenCalledTimes(1);
    expect(replace).toHaveBeenCalledWith("/libros?q=drac&estanteria=gotico", { scroll: false });
  });

  it("si la URL cambia por fuera (botón atrás, menú), el input se pone al día", () => {
    const { rerender } = render(<SearchBox initialQuery="dune" initialSort="titulo" />);
    // el servidor vuelve a pintar la page con otra URL: llegan props nuevas
    rerender(<SearchBox initialQuery="" initialSort="anio" />);

    expect(screen.getByRole("searchbox")).toHaveValue("");
    expect(screen.getByRole("combobox")).toHaveValue("anio");
    act(() => vi.advanceTimersByTime(1000));
    expect(replace).not.toHaveBeenCalled(); // ponerse al dia no es pedir otra pagina
  });
});
