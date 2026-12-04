import { $$, punteroFino, reducirMovimiento } from "./entorno";

// Versión táctil del halo azul de las tarjetas (.glow). Sin un mouse que seguir,
// se ilumina la tarjeta que pasa por el centro de la pantalla al hacer scroll (una sola a la vez).
// Con mouse no hace nada: ahí el halo sigue al cursor (scripts/puntero.ts).
const DISTANCIA_MAX = 0.2; // fracción del alto de pantalla: más lejos del centro, ninguna se enciende

// Distancia entre la línea central de la pantalla y la tarjeta (0 si la línea la cruza).
function distanciaAlCentro(tarjeta: Element, centro: number): number {
  const caja = tarjeta.getBoundingClientRect();
  if (caja.top <= centro && caja.bottom >= centro) return 0;
  return Math.min(Math.abs(caja.top - centro), Math.abs(caja.bottom - centro));
}

export function iniciarBrilloTactil(): void {
  if (punteroFino || reducirMovimiento) return;
  const tarjetas = $$(".glow");
  if (!tarjetas.length) return;

  // Solo se miden las tarjetas que están en pantalla.
  const visibles = new Set<Element>();
  let encendida: Element | undefined;
  let pendiente = false;

  const actualizar = () => {
    pendiente = false;
    const centro = window.innerHeight / 2;
    let elegida: Element | undefined;
    let menor = window.innerHeight * DISTANCIA_MAX;
    for (const tarjeta of visibles) {
      const distancia = distanciaAlCentro(tarjeta, centro);
      if (distancia <= menor) {
        menor = distancia;
        elegida = tarjeta;
      }
    }
    if (elegida === encendida) return;
    encendida?.classList.remove("is-lit");
    elegida?.classList.add("is-lit");
    encendida = elegida;
  };
  const pedirActualizacion = () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(actualizar);
  };

  const observador = new IntersectionObserver((entradas) => {
    for (const entrada of entradas) {
      if (entrada.isIntersecting) visibles.add(entrada.target);
      else visibles.delete(entrada.target);
    }
    pedirActualizacion();
  });
  tarjetas.forEach((tarjeta) => observador.observe(tarjeta));
  window.addEventListener("scroll", pedirActualizacion, { passive: true });
}
