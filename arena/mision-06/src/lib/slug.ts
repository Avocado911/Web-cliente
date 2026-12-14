// convierte un titulo en un trozo de URL: "Cien años de soledad" -> "cien-anos-de-soledad"
export function slugify(text: string): string {
  return text
    .normalize("NFD") // separa la letra de su tilde: "á" -> "a" + acento
    .replace(/[̀-ͯ]/g, "") // y quita los acentos sueltos
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-") // todo lo que no sea letra o numero, un guion
    .replace(/^-+|-+$/g, ""); // sin guiones al principio ni al final
}
