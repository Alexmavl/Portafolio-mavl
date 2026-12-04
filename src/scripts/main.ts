import { iniciarFotoViajera } from "./foto-viajera";
import { iniciarNavegacion } from "./navegacion";
import { iniciarPuntero } from "./puntero";
import { iniciarBrilloTactil } from "./brillo-tactil";
import { iniciarRevelado } from "./revelar";
import { iniciarScroll } from "./scroll";

// Punto de entrada de las interacciones comunes a todas las páginas.
// Cada módulo arranca por separado: si uno falla, los demás siguen funcionando.
const modulos: Array<[string, () => void]> = [
  ["revelado", iniciarRevelado],
  ["scroll", iniciarScroll],
  ["navegación", iniciarNavegacion],
  ["puntero", iniciarPuntero],
  ["brillo táctil", iniciarBrilloTactil],
  ["foto viajera", iniciarFotoViajera],
];

for (const [nombre, iniciar] of modulos) {
  try {
    iniciar();
  } catch (error) {
    // Si el revelado falla, se muestra todo el contenido en lugar de dejarlo oculto.
    if (nombre === "revelado") document.documentElement.classList.remove("js");
    console.error(`[portafolio] No se pudo iniciar "${nombre}":`, error);
  }
}
