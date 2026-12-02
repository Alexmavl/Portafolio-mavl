// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  // URL pública: la usan el sitemap, las etiquetas canonical y Open Graph.
  site: "https://marvinvasquezdev.netlify.app",
  integrations: [sitemap()],
  // El CSS del sitio es pequeño: incrustarlo en el HTML evita una petición que bloquea el primer pintado.
  build: { inlineStylesheets: "always" },
  // Fuentes descargadas en el build y servidas desde el propio sitio: no bloquean el primer pintado
  // y Astro genera respaldos con las mismas métricas para que el texto no salte al cargar.
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Red Hat Display",
      cssVariable: "--font-display",
      weights: [400, 500],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Red Hat Text",
      cssVariable: "--font-body",
      weights: [400, 500],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "JetBrains Mono",
      cssVariable: "--font-mono",
      weights: [400, 500],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["ui-monospace", "monospace"],
    },
  ],
  // Precarga las páginas al pasar el mouse por un enlace: la navegación se siente instantánea.
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
});
