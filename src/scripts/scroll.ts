import Lenis from "lenis";
import { $, $$, punteroFino, reducirMovimiento } from "./entorno";

const UMBRAL_OCULTAR_HEADER_PX = 120;
// La línea de tiempo se dibuja hasta este punto de la pantalla (72 % de la altura).
const LINEA_TIEMPO_ALCANCE = 0.72;
// Un hito se enciende cuando la línea pasa unos píxeles por debajo de su borde superior.
const HITO_HOLGURA_PX = 10;

let lenis: Lenis | null = null;

// Los diálogos pausan el scroll suave mientras están abiertos.
export const pausarScroll = (): void => lenis?.stop();
export const reanudarScroll = (): void => lenis?.start();
export const irArriba = (): void => {
  if (lenis) lenis.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: reducirMovimiento ? "auto" : "smooth" });
};

// Altura del header + margen, leída del CSS para no duplicar el valor.
function desplazamientoAnclas(): number {
  const estilos = getComputedStyle(document.documentElement);
  return parseFloat(estilos.getPropertyValue("--nav-h")) + parseFloat(estilos.getPropertyValue("--scroll-margen"));
}

function actualizarProgreso(barra: HTMLElement | null): void {
  const maximo = document.documentElement.scrollHeight - window.innerHeight;
  barra?.style.setProperty("--sp", maximo > 0 ? (window.scrollY / maximo).toFixed(4) : "0");
}

function actualizarLineasDeTiempo(lineas: HTMLElement[]): void {
  for (const linea of lineas) {
    const caja = linea.getBoundingClientRect();
    const avance = reducirMovimiento ? 1 : Math.min(1, Math.max(0, (window.innerHeight * LINEA_TIEMPO_ALCANCE - caja.top) / caja.height));
    linea.style.setProperty("--p", avance.toFixed(3));
    const alcance = caja.top + avance * caja.height;
    for (const hito of linea.children) {
      hito.classList.toggle("is-lit", reducirMovimiento || hito.getBoundingClientRect().top + HITO_HOLGURA_PX <= alcance);
    }
  }
}

function crearControlHeader(): (y: number) => void {
  const nav = $("#nav");
  const menu = $("#menu");
  let ultimoY = window.scrollY;
  return (y) => {
    const bajando = y > ultimoY && y > UMBRAL_OCULTAR_HEADER_PX;
    // Nunca se oculta con el menú abierto ni con el foco dentro (WCAG 2.4.11).
    const ocupado = menu?.classList.contains("is-open") || nav?.matches(":focus-within");
    nav?.classList.toggle("is-hidden", bajando && !ocupado);
    ultimoY = y;
  };
}

export function iniciarScroll(): void {
  const barra = $("#scrollProgress");
  const lineas = $$(".timeline");
  const controlarHeader = crearControlHeader();
  const actualizar = () => {
    actualizarProgreso(barra);
    controlarHeader(window.scrollY);
    actualizarLineasDeTiempo(lineas);
  };

  // Scroll suave solo en escritorio y si el visitante no pidió reducir movimiento.
  if (!reducirMovimiento && punteroFino) {
    lenis = new Lenis({ autoRaf: true, lerp: 0.1, anchors: { offset: -desplazamientoAnclas() } });
    lenis.on("scroll", actualizar);
  } else {
    let pendiente = false;
    window.addEventListener("scroll", () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(() => {
        actualizar();
        pendiente = false;
      });
    }, { passive: true });
  }

  // La altura de la página cambia al girar el teléfono o cambiar el tamaño de la ventana.
  window.addEventListener("resize", () => requestAnimationFrame(actualizar), { passive: true });
  actualizar();

  $$("[data-ir-arriba]").forEach((boton) => boton.addEventListener("click", irArriba));
}
