// tipos compartidos por servidor y cliente (solo datos, nada de funciones,
// porque lo que cruza la frontera servidor -> cliente se serializa)

export const SHELVES = {
  fantasia: "Fantasía",
  "ciencia-ficcion": "Ciencia ficción",
  gotico: "Gótico y terror",
  misterio: "Misterio",
  clasicos: "Clásicos",
} as const;

export type ShelfId = keyof typeof SHELVES;

export const SHELF_IDS = Object.keys(SHELVES) as ShelfId[];

export interface Book {
  slug: string;
  title: string;
  author: string;
  year: number;
  pages: number;
  shelf: ShelfId;
  summary: string;
  // obra en OpenLibrary: solo la tienen los libros del fondo original
  olWork?: string;
  coverId?: number;
  // true si lo ha donado un usuario desde el formulario
  donated?: boolean;
}
