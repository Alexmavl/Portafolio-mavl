import { $$, punteroFino, reducirMovimiento } from "./entorno";

const FUERZA_MAGNETICA_X = 0.25;
const FUERZA_MAGNETICA_Y = 0.35;
const INCLINACION_MAX_GRADOS = 6;

const posicionRelativa = (e: PointerEvent, el: Element) => {
  const caja = el.getBoundingClientRect();
  return { x: e.clientX - caja.left, y: e.clientY - caja.top, ancho: caja.width, alto: caja.height };
};

// Efectos que siguen al mouse. En pantallas táctiles o con "reducir movimiento" no se activan.
export function iniciarPuntero(): void {
  if (!punteroFino || reducirMovimiento) return;

  // Halo de luz que sigue al cursor dentro de las tarjetas.
  $$(".glow").forEach((tarjeta) => tarjeta.addEventListener("pointermove", (e) => {
    const { x, y } = posicionRelativa(e, tarjeta);
    tarjeta.style.setProperty("--mx", `${x}px`);
    tarjeta.style.setProperty("--my", `${y}px`);
  }));

  // Botones que se acercan levemente al cursor. La posición base se mide al entrar:
  // medir el botón ya desplazado en cada movimiento lo haría temblar.
  $$(".magnetic").forEach((boton) => {
    let base: DOMRect | null = null;
    boton.addEventListener("pointerenter", () => { base = boton.getBoundingClientRect(); });
    boton.addEventListener("pointermove", (e) => {
      if (!base) return;
      const dx = e.clientX - (base.left + base.width / 2);
      const dy = e.clientY - (base.top + base.height / 2);
      boton.style.transform = `translate(${dx * FUERZA_MAGNETICA_X}px, ${dy * FUERZA_MAGNETICA_Y}px)`;
    });
    boton.addEventListener("pointerleave", () => {
      base = null;
      boton.style.transform = "";
    });
  });

  // Rejilla de puntos que se ilumina alrededor del cursor.
  $$("[data-spotlight]").forEach((zona) => {
    const capa = zona.querySelector<HTMLElement>("[data-spotlight-capa]");
    if (!capa) return;
    zona.addEventListener("pointermove", (e) => {
      const { x, y } = posicionRelativa(e, zona);
      capa.style.setProperty("--hx", `${x}px`);
      capa.style.setProperty("--hy", `${y}px`);
    });
  });

  // Inclinación 3D leve hacia el cursor.
  $$("[data-tilt]").forEach((zona) => {
    const objetivo = zona.querySelector<HTMLElement>("[data-tilt-objetivo]") ?? zona;
    zona.addEventListener("pointermove", (e) => {
      const { x, y, ancho, alto } = posicionRelativa(e, zona);
      objetivo.style.setProperty("--ry", `${(x / ancho - 0.5) * INCLINACION_MAX_GRADOS}deg`);
      objetivo.style.setProperty("--rx", `${-(y / alto - 0.5) * INCLINACION_MAX_GRADOS}deg`);
    });
    zona.addEventListener("pointerleave", () => {
      objetivo.style.setProperty("--ry", "0deg");
      objetivo.style.setProperty("--rx", "0deg");
    });
  });
}
