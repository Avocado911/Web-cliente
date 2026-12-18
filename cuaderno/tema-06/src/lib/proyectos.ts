export type Proyecto = {
  slug: string;
  titulo: string;
  descripcion: string;
  tecnologias: string[];
  anio: number;
};

// datos tipados en un modulo de servidor: nadie del navegador pide esto con useEffect
export const proyectos: Proyecto[] = [
  { slug: "biblioteca-arcana", titulo: "Biblioteca Arcana", descripcion: "Catálogo de libros con búsqueda y favoritos hecho con Next.js.", tecnologias: ["Next.js", "TypeScript", "Tailwind"], anio: 2026 },
  { slug: "memoria-cosmica", titulo: "Memoria Cósmica", descripcion: "Juego de parejas con React y estado inmutable.", tecnologias: ["React", "Vite"], anio: 2026 },
  { slug: "videoclub-nebula", titulo: "Videoclub Nébula", descripcion: "Gestor de películas con filtros y listas.", tecnologias: ["React", "JavaScript"], anio: 2026 },
  { slug: "forja-de-habitos", titulo: "Forja de hábitos", descripcion: "Seguimiento de hábitos diarios con rachas.", tecnologias: ["React", "localStorage"], anio: 2026 },
];

export function getProyectos(): Proyecto[] {
  return proyectos;
}

export function getProyecto(slug: string): Proyecto | undefined {
  return proyectos.find((p) => p.slug === slug);
}
