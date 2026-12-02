import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Cada proyecto es un archivo Markdown en src/content/proyectos/.
// Agregar un proyecto = crear un archivo nuevo; ningún componente cambia.
const proyectos = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/proyectos" }),
  schema: ({ image }) =>
    z
      .object({
        titulo: z.string().min(1),
        resumen: z.string().min(1).max(220),
        orden: z.number().int().positive(),
        destacado: z.boolean().default(false),
        anio: z.number().int().min(2010).optional(),
        rol: z.string().min(1),
        stack: z.array(z.string().min(1)).min(1),
        imagen: image(),
        imagenAlt: z.string().min(1),
        // Solo http(s): impide enlaces "javascript:" u otros esquemas peligrosos.
        repo: z.url({ protocol: /^https?$/ }).optional(),
        demo: z.url({ protocol: /^https?$/ }).optional(),
        privado: z.boolean().default(false),
      })
      .refine((p) => !(p.privado && p.repo), {
        message: "Un proyecto privado no lleva enlace al repositorio",
      }),
});

export const collections = { proyectos };
