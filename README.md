# Portafolio — Marvin Alexander Vásquez López

Portafolio personal de un Desarrollador de Software en Guatemala, con experiencia en frontend y backend: sistemas de gestión con .NET, Node.js, React, SQL Server y PostgreSQL.

🌐 **En vivo:** https://marvinvasquezdev.netlify.app

## Stack

| Herramienta | Uso |
| --- | --- |
| **Astro 7** | Sitio estático (casi sin JavaScript), rutas por archivo y optimización de imágenes |
| **TypeScript** | Datos tipados y scripts de interacción |
| **Content Collections + Zod** | Cada proyecto es un archivo Markdown validado contra un esquema |
| **View Transitions (nativas)** | La captura de un proyecto se transforma en la portada de su caso de estudio |
| **Lenis** | Scroll suave en escritorio |
| **Fuentes propias (Astro Fonts)** | Red Hat Display / Text y JetBrains Mono servidas desde el sitio |
| **Netlify** | Despliegue continuo |

## Cómo correrlo

Requiere **Node.js 22.23.4 o superior**.

```bash
npm install
npm run dev       # servidor de desarrollo en http://localhost:4321
npm run build     # chequeo de tipos (astro check) + build en dist/
npm run preview   # sirve el build de producción
```

## Estructura

```
src/
├── content/proyectos/   Un archivo .md por proyecto (caso de estudio)
├── content.config.ts    Esquema validado de los proyectos
├── data/
│   ├── perfil.ts        Datos personales, experiencia, educación, certificaciones
│   └── tecnologias.ts   Nombre e ícono de cada tecnología
├── components/          Secciones de la página (Hero, Stack, Contacto, ...)
├── layouts/Base.astro   HTML base, SEO, Open Graph y JSON-LD
├── pages/               Rutas: /, /proyectos/, /proyectos/[id]/, 404
├── scripts/             Animaciones e interacciones (TypeScript sin dependencias)
└── styles/global.css    Tokens de diseño y estilos compartidos
```

## Tareas frecuentes

**Agregar un proyecto:** crea `src/content/proyectos/mi-proyecto.md` con su frontmatter (`titulo`, `resumen`, `orden`, `rol`, `stack`, `imagen`, `imagenAlt` y, opcionalmente, `repo`, `demo`, `anio`, `destacado`, `privado`) y pon su captura en `src/assets/proyectos/`. Su página se genera sola. Si un campo falta o es inválido, el build falla con un mensaje claro.

**Destacar un proyecto en la portada:** `destacado: true` en su archivo.

**Proyecto con repositorio privado:** `privado: true` y sin `repo`; se muestra con la etiqueta "Código privado".

**Cambiar datos personales o el stack:** edita `src/data/perfil.ts`. La ventana de código del inicio (`Perfil.cs`) se genera a partir de esos datos.

**Agregar una tecnología:** su ícono en `public/icons/` y una entrada en `src/data/tecnologias.ts`.

## Accesibilidad y rendimiento

- Lighthouse: 100 en accesibilidad, buenas prácticas y SEO.
- Respeta "reducir movimiento" del sistema: sin animaciones, todo el contenido visible.
- Navegable con teclado; contraste WCAG AA en todos los textos.
- LCP de ~1.1 s en un teléfono de gama media con 4G lento (medición de laboratorio).

## Contacto

- LinkedIn: https://www.linkedin.com/in/marvin-vasquez-27557397/
- GitHub: https://github.com/Alexmavl
