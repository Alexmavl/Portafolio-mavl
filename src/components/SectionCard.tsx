import type { FC } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

const GLASS_CARD_CLASSES =
  "bg-white/10 backdrop-blur-md rounded-3xl ring-1 ring-cyan-500/30 shadow-[0_0_40px_5px_rgba(99,102,241,0.2)] p-6 sm:p-8 md:p-10";

// Contenedor de vidrio compartido por todas las secciones de la página.
const SectionCard: FC<HTMLMotionProps<"div">> = ({ className, ...props }) => (
  <motion.div
    className={className ? `${GLASS_CARD_CLASSES} ${className}` : GLASS_CARD_CLASSES}
    {...props}
  />
);

export default SectionCard;
