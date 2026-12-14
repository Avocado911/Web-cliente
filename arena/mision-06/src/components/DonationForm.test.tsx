// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import DonationForm from "./DonationForm";

// useRouter solo existe dentro de la app de Next: se sustituye por un espia
const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push, refresh: vi.fn() }) }));

beforeEach(() => push.mockClear());

// rellena el formulario como lo haria una persona
async function fillForm(user: ReturnType<typeof userEvent.setup>, title = "Los dragones del Edén") {
  await user.type(screen.getByLabelText("Título"), title);
  await user.type(screen.getByLabelText("Autor"), "Carl Sagan");
  await user.type(screen.getByLabelText("Año"), "1977");
  await user.type(screen.getByLabelText("Páginas"), "263");
  await user.selectOptions(screen.getByLabelText("Estantería"), "clasicos");
  await user.type(screen.getByLabelText(/de qué va/i), "Ensayo sobre la evolución de la inteligencia humana.");
}

describe("DonationForm", () => {
  it("con el formulario vacío marca los errores y no llama al API", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const user = userEvent.setup();
    render(<DonationForm />);

    await user.click(screen.getByRole("button", { name: /donar/i }));

    expect(screen.getByLabelText("Título")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("Falta el autor")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("si el servidor responde 409, enseña su mensaje y no navega", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        status: 409,
        json: async () => ({ error: "Ese libro ya está en la biblioteca", fields: { title: "Ya hay un libro con ese título" } }),
      }),
    );
    const user = userEvent.setup();
    render(<DonationForm />);

    await fillForm(user, "Drácula");
    await user.click(screen.getByRole("button", { name: /donar/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Ese libro ya está en la biblioteca");
    expect(screen.getByText("Ya hay un libro con ese título")).toBeInTheDocument();
    expect(push).not.toHaveBeenCalled();
    // el boton vuelve a estar disponible para corregir y reenviar
    expect(screen.getByRole("button", { name: /donar/i })).toBeEnabled();
  });

  it("con un 201 manda los datos ya convertidos y lleva a la ficha nueva", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ status: 201, json: async () => ({ slug: "los-dragones-del-eden" }) });
    vi.stubGlobal("fetch", fetchMock);
    const user = userEvent.setup();
    render(<DonationForm />);

    await fillForm(user);
    await user.click(screen.getByRole("button", { name: /donar/i }));

    await vi.waitFor(() => expect(push).toHaveBeenCalledWith("/libros/los-dragones-del-eden"));
    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/libros");
    // al API llegan numeros, no el texto de los inputs
    expect(JSON.parse(options.body)).toMatchObject({ year: 1977, pages: 263, shelf: "clasicos" });
  });

  it("si se cae la red, avisa sin perder lo escrito", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    const user = userEvent.setup();
    render(<DonationForm />);

    await fillForm(user);
    await user.click(screen.getByRole("button", { name: /donar/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/sin conexión/i);
    expect(screen.getByLabelText("Autor")).toHaveValue("Carl Sagan");
  });
});
