import { $, $$ } from "./entorno";

// Píldora que se desliza bajo el enlace de la sección visible.
function iniciarSeccionActiva(enlaces: HTMLAnchorElement[]): void {
  const pildora = $("#navPill");
  let activo: HTMLAnchorElement | undefined;

  const colocarPildora = () => {
    if (!pildora) return;
    if (!activo || activo.offsetWidth === 0) {
      pildora.style.opacity = "0";
      return;
    }
    pildora.style.width = `${activo.offsetWidth}px`;
    pildora.style.transform = `translateX(${activo.offsetLeft}px)`;
    pildora.style.opacity = "1";
  };

  const secciones = $$("main section[id]");
  if (!secciones.length) return;
  const espia = new IntersectionObserver((entradas) => {
    for (const entrada of entradas) {
      if (!entrada.isIntersecting) continue;
      activo = enlaces.find((a) => a.hash === `#${entrada.target.id}`);
      // "location": los lectores de pantalla anuncian la sección actual (un valor vacío equivale a false).
      for (const a of enlaces) {
        if (a === activo) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      }
      colocarPildora();
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  secciones.forEach((s) => espia.observe(s));

  // El ancho de los enlaces cambia al cargar las fuentes o al cambiar el tamaño de la ventana.
  window.addEventListener("resize", colocarPildora, { passive: true });
  void document.fonts.ready.then(colocarPildora);
}

function iniciarMenuMovil(enlaces: HTMLAnchorElement[]): void {
  const menu = $("#menu");
  const boton = $<HTMLButtonElement>("#menuBtn");
  if (!menu || !boton) return;

  const abrir = (abierto: boolean) => {
    menu.classList.toggle("is-open", abierto);
    boton.setAttribute("aria-expanded", String(abierto));
    // El ícono (☰ / ✕) cambia solo con CSS a partir de aria-expanded.
    boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  };
  boton.addEventListener("click", () => abrir(!menu.classList.contains("is-open")));
  enlaces.forEach((a) => a.addEventListener("click", () => abrir(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) {
      abrir(false);
      boton.focus();
    }
  });
}

export function iniciarNavegacion(): void {
  const enlaces = $$<HTMLAnchorElement>(".nav-links a");
  iniciarSeccionActiva(enlaces);
  iniciarMenuMovil(enlaces);
}
