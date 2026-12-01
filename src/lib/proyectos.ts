import { getCollection, type CollectionEntry } from "astro:content";

export type Proyecto = CollectionEntry<"proyectos">;

// Todos los proyectos en el orden definido por el campo `orden` de cada archivo.
export async function obtenerProyectos(): Promise<Proyecto[]> {
  const proyectos = await getCollection("proyectos");
  return [...proyectos].sort((a, b) => a.data.orden - b.data.orden);
}

// Los marcados con `destacado: true` van en la portada.
export async function obtenerDestacados(): Promise<Proyecto[]> {
  return (await obtenerProyectos()).filter((p) => p.data.destacado);
}
