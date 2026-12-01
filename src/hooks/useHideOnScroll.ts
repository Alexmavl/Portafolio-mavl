import { useEffect, useRef, useState } from "react";

const DEFAULT_THRESHOLD_PX = 100;

/**
 * Indica si un elemento fijo (p. ej. el header) debe ocultarse:
 * true al bajar más allá de `thresholdPx`, false al subir.
 * Usa un listener pasivo y agrupa los eventos por frame de animación.
 */
export function useHideOnScroll(thresholdPx: number = DEFAULT_THRESHOLD_PX): boolean {
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    let frameId: number | null = null;

    const update = () => {
      frameId = null;
      const currentY = window.scrollY;
      setIsHidden(currentY > lastScrollY.current && currentY > thresholdPx);
      lastScrollY.current = currentY;
    };

    const handleScroll = () => {
      if (frameId === null) frameId = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [thresholdPx]);

  return isHidden;
}
