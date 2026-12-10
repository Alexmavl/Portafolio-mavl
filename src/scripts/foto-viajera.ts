import { $, reducirMovimiento } from "./entorno";

// "Foto viajera": la foto del hero baja por la página en zigzag, como por un tobogán.
// En cada sección viaja por el margen libre, alternando izquierda y derecha,
// cruza de lado en el espacio entre secciones (con curvas Bézier) y aterriza en Contacto.
// Sin margen libre (celulares, tablets) no hay viaje: solo el aterrizaje en Contacto.

const SECCIONES = ["proyectos", "experiencia", "stack", "certificaciones"] as const;
const TAMANO_VIAJE_MAX = 88; // px de la foto mientras viaja
const TAMANO_VIAJE_MIN = 56; // si el margen no deja al menos esto, el efecto no se activa
const TAMANO_BASE = 148; // tamaño real del elemento; los demás tamaños se logran con scale()
const MARGEN_LATERAL = 12; // aire entre la foto y el borde de la pantalla o del contenido
const FIN_DE_SECCION = 48; // la curva empieza este tanto antes del final de cada sección
const GIRO_MAX_GRADOS = 16; // inclinación máxima en las curvas
const FACTOR_GIRO = 10;
const ITERACIONES_BISECCION = 20;
const ESPERA_ENTRADA_PERFIL_MS = 2200;
const PANTALLA_PARA_ATERRIZAR = 0.7; // en móvil, la foto cae cuando su sitio en Contacto sube a este punto de la pantalla

interface Punto { x: number; y: number; tamano: number }
interface Tramo { a: Punto; b: Punto; curva: boolean }
interface Estado { x: number; tamano: number; giro: number }

const posicionEnDocumento = (el: Element) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + window.scrollX, y: r.top + window.scrollY, ancho: r.width, alto: r.height };
};
const interpolar = (a: number, b: number, t: number) => a + (b - a) * t;
const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

// Curva Bézier cúbica con salida y llegada verticales (forma de tobogán).
function bezier(a: Punto, b: Punto, t: number) {
  const medio = (b.y - a.y) / 2;
  const u = 1 - t;
  const x = u ** 3 * a.x + 3 * u * u * t * a.x + 3 * u * t * t * b.x + t ** 3 * b.x;
  const y = u ** 3 * a.y + 3 * u * u * t * (a.y + medio) + 3 * u * t * t * (b.y - medio) + t ** 3 * b.y;
  const dx = 6 * u * t * (b.x - a.x);
  const dy = 3 * u * u * medio + 6 * u * t * (b.y - medio - a.y - medio) + 3 * t * t * medio;
  return { x, y, dx, dy };
}

// En una curva con extremos verticales, "y" crece siempre con t: se busca t por bisección.
function tParaY(a: Punto, b: Punto, y: number): number {
  let bajo = 0;
  let alto = 1;
  for (let i = 0; i < ITERACIONES_BISECCION; i++) {
    const medio = (bajo + alto) / 2;
    if (bezier(a, b, medio).y < y) bajo = medio;
    else alto = medio;
  }
  return (bajo + alto) / 2;
}

function construirTramos(): Tramo[] | null {
  const origen = $("[data-viaje-origen]");
  const destino = $("[data-viaje-destino]");
  const hero = $("#inicio");
  const contenedor = $("main .wrap");
  if (!origen || !destino || !hero || !contenedor) return null;

  // Espacio libre entre el borde de la pantalla y el contenido.
  const inicioContenido = contenedor.getBoundingClientRect().left + parseFloat(getComputedStyle(contenedor).paddingLeft);
  const tamanoViaje = Math.min(TAMANO_VIAJE_MAX, inicioContenido - MARGEN_LATERAL * 2);
  if (tamanoViaje < TAMANO_VIAJE_MIN) return null;
  const xIzquierda = inicioContenido / 2;
  const xDerecha = window.innerWidth - inicioContenido / 2;

  const o = posicionEnDocumento(origen);
  const inicio: Punto = { x: o.x + o.ancho / 2, y: o.y + o.alto / 2, tamano: o.ancho };
  const finHero = posicionEnDocumento(hero);
  const puntos: Punto[] = [inicio, { ...inicio, y: finHero.y + finHero.alto - FIN_DE_SECCION }];

  SECCIONES.forEach((id, i) => {
    const seccion = $(`#${id}`);
    const titulo = seccion?.querySelector("h2");
    if (!seccion || !titulo) return;
    const x = i % 2 === 0 ? xIzquierda : xDerecha;
    const t = posicionEnDocumento(titulo);
    const s = posicionEnDocumento(seccion);
    puntos.push({ x, y: t.y + t.alto / 2, tamano: tamanoViaje }, { x, y: s.y + s.alto - FIN_DE_SECCION, tamano: tamanoViaje });
  });

  const d = posicionEnDocumento(destino);
  puntos.push({ x: d.x + d.ancho / 2, y: d.y + d.alto / 2, tamano: TAMANO_BASE });

  // Tramos alternos: recta (bajar por el margen) y curva (cruzar de lado).
  return puntos.slice(1).map((b, i) => ({ a: puntos[i], b, curva: i % 2 === 1 }));
}

function estadoEn(tramos: Tramo[], y: number): Estado {
  const tramo = tramos.find((t) => y <= t.b.y) ?? tramos[tramos.length - 1];
  const { a, b, curva } = tramo;
  const avanceLineal = b.y === a.y ? 1 : limitar((y - a.y) / (b.y - a.y), 0, 1);
  if (!curva) return { x: b.x, tamano: interpolar(a.tamano, b.tamano, avanceLineal), giro: 0 };
  const t = tParaY(a, b, y);
  const punto = bezier(a, b, t);
  const pendiente = punto.dy === 0 ? 0 : punto.dx / punto.dy;
  return { x: punto.x, tamano: interpolar(a.tamano, b.tamano, t), giro: limitar(pendiente * FACTOR_GIRO, -GIRO_MAX_GRADOS, GIRO_MAX_GRADOS) };
}

const colocar = (foto: HTMLElement, x: number, y: number, giro: number, tamano: number) => {
  foto.style.transform = `translate3d(${x - TAMANO_BASE / 2}px, ${y - window.scrollY - TAMANO_BASE / 2}px, 0) rotate(${giro}deg) scale(${tamano / TAMANO_BASE})`;
};

export function iniciarFotoViajera(): void {
  const foto = $<HTMLElement>(".viaje-foto");
  const destino = $("[data-viaje-destino]");
  if (reducirMovimiento || !foto || !destino) return;
  const raiz = document.documentElement;

  let tramos: Tramo[] | null = null;
  let pendiente = false;
  // Avance de la foto por cada píxel de scroll. Normalmente 1 (la foto se queda a la misma
  // altura de la pantalla); si el aterrizaje queda más abajo de lo que la página deja bajar,
  // la foto avanza un poco más rápido para llegar justo al final del scroll.
  let velocidad = 1;

  const dibujarViaje = (recorrido: Tramo[]) => {
    const yInicio = recorrido[0].a.y;
    const yFin = recorrido[recorrido.length - 1].b.y;
    const y = limitar(yInicio + window.scrollY * velocidad, yInicio, yFin);
    const { x, tamano, giro } = estadoEn(recorrido, y);
    colocar(foto, x, y, giro, tamano);
    foto.classList.toggle("aterrizo", y >= yFin);
  };

  // Pantallas angostas: no hay margen para el viaje. La foto se queda en el hero y,
  // cuando Contacto entra en pantalla, una copia cae desde arriba y aterriza ahí.
  const dibujarAterrizaje = () => {
    const d = posicionEnDocumento(destino);
    const y = d.y + d.alto / 2;
    colocar(foto, d.x + d.ancho / 2, y, 0, TAMANO_BASE);
    foto.classList.toggle("aterrizo", y - window.scrollY < window.innerHeight * PANTALLA_PARA_ATERRIZAR);
  };

  const dibujar = () => {
    pendiente = false;
    if (tramos) dibujarViaje(tramos);
    else if (raiz.classList.contains("viaje-movil")) dibujarAterrizaje();
  };
  const pedirDibujo = () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(dibujar);
  };

  const recalcular = () => {
    raiz.classList.remove("viaje-activo", "viaje-movil");
    tramos = construirTramos();
    if (!tramos) {
      raiz.classList.add("viaje-movil");
      pedirDibujo();
      return;
    }
    raiz.classList.add("viaje-activo");
    // Con el espacio de aterrizaje ya visible, las posiciones cambian: se miden de nuevo.
    tramos = construirTramos();
    if (!tramos) return;
    const alto = document.documentElement.scrollHeight;
    const scrollMaximo = Math.max(1, alto - window.innerHeight);
    const recorrido = tramos[tramos.length - 1].b.y - tramos[0].a.y;
    velocidad = Math.max(1, recorrido / scrollMaximo);
    pedirDibujo();
  };

  let temporizador: number | undefined;
  const recalcularPronto = () => {
    window.clearTimeout(temporizador);
    temporizador = window.setTimeout(recalcular, 150);
  };

  window.addEventListener("scroll", pedirDibujo, { passive: true });
  window.addEventListener("resize", recalcularPronto, { passive: true });
  // Imágenes y fuentes cambian la altura de la página al cargar.
  window.addEventListener("load", recalcular);
  void document.fonts.ready.then(recalcular);
  // El perfil del hero termina su animación de entrada a los ~2 s: se mide de nuevo su posición final.
  window.setTimeout(recalcular, ESPERA_ENTRADA_PERFIL_MS);
  recalcular();
}
