---
titulo: Parroquia Santa Cruz
resumen: Sitio oficial de la Parroquia Santa Cruz de Chiquimulilla. Guía de sacramentos, horarios, comunidades y consulta de registros, sin backend ni base de datos.
orden: 2
destacado: true
anio: 2026
rol: Diseño y desarrollo
stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "Zod", "Vitest", "GitHub Actions"]
imagen: ../../assets/proyectos/parroquia.webp
imagenAlt: Portada del sitio de la Parroquia Santa Cruz con el templo colonial
repo: https://github.com/Alexmavl/parroquiasantacruzchiquimulilla
demo: https://alexmavl.github.io/parroquiasantacruzchiquimulilla/
---

## El problema

Los feligreses necesitaban saber requisitos de sacramentos, horarios de misa y cómo pedir una constancia sin tener que llegar al despacho parroquial a preguntar.

## Qué construí

Un sitio estático, accesible y rápido, pensado para feligreses y visitantes. **Sin backend, sin base de datos y sin pagos**: las solicitudes se canalizan por WhatsApp y las constancias se entregan en el despacho.

- **Guía de sacramentos**: requisitos, tiempos de anticipación, modalidad ordinaria y supletoria para adultos, e impresión de requisitos.
- **Horarios** de misas, confesiones y atención del despacho.
- **Ubicación** con mapa y botones directos a Google Maps y Waze.
- **Templos de las comunidades** con fotografías, horarios y mapas.
- **Consulta de registros parroquiales**: índice de libros sacramentales y asistencia para localizar partidas.

## Decisiones técnicas

- **Prerenderizado estático (SSG)** de todas las rutas con `vite-react-ssg`: carga rápida y buen posicionamiento.
- **El contenido vive en archivos JSON y Markdown**, validados con **Zod** antes de cada build. Si un dato viene mal, el sitio no se publica.
- **Pruebas con Vitest** y despliegue continuo con **GitHub Actions** a GitHub Pages.
- Tema litúrgico azul marino con detalles dorados e íconos sacros vectoriales propios.

## Resultado

Un sitio en producción que la parroquia puede actualizar editando contenido, sin tocar código.
