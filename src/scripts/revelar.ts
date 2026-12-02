import { $$, reducirMovimiento } from "./entorno";

const DURACION_CONTADOR_MS = 1400;

// El HTML ya trae el número final (se ve aunque JavaScript falle); aquí solo se anima desde 0.
function animarContador(el: HTMLElement): void {
  const objetivo = Number(el.dataset.count);
  if (reducirMovimiento || Number.isNaN(objetivo)) return;
  const inicio = performance.now();
  const paso = (ahora: number) => {
    const avance = Math.min(1, (ahora - inicio) / DURACION_CONTADOR_MS);
    el.textContent = String(Math.round(objetivo * (1 - Math.pow(1 - avance, 3))));
    if (avance < 1) requestAnimationFrame(paso);
  };
  el.textContent = "0";
  requestAnimationFrame(paso);
}

function mostrar(el: HTMLElement): void {
  el.classList.add("is-in");
  $$("[data-count]", el).forEach(animarContador);
}

// Revela una sola vez cada bloque y título al entrar en pantalla.
// Los títulos de la primera pantalla ([data-al-cargar]) se animan solo con CSS.
export function iniciarRevelado(): void {
  const elementos = $$("[data-reveal], [data-split]:not([data-al-cargar])");
  if (reducirMovimiento) {
    elementos.forEach(mostrar);
    return;
  }
  const observador = new IntersectionObserver((entradas) => {
    for (const entrada of entradas) {
      if (!entrada.isIntersecting) continue;
      mostrar(entrada.target as HTMLElement);
      observador.unobserve(entrada.target);
    }
  }, { rootMargin: "0px 0px -12% 0px" });
  elementos.forEach((el) => observador.observe(el));
}
