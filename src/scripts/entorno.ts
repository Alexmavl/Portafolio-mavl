// Preferencias del visitante que deciden qué animaciones se activan.
export const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Solo con mouse o trackpad: los efectos de puntero no tienen sentido en pantallas táctiles.
export const punteroFino = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export const $ = <T extends Element = HTMLElement>(selector: string, raiz: ParentNode = document): T | null =>
  raiz.querySelector<T>(selector);

export const $$ = <T extends Element = HTMLElement>(selector: string, raiz: ParentNode = document): T[] =>
  [...raiz.querySelectorAll<T>(selector)];
