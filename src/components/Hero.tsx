import type { FC } from "react";
import { FaMapMarkerAlt, FaEnvelope, FaCode, FaChevronDown } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { contactEmail, heroStack, socialLinks } from "../data";
import { technologies } from "../technologies";
import TechIcon from "./TechIcon";
import SectionCard from "./SectionCard";

// Colores iniciales en rgba: Framer Motion no puede animar desde los
// colores oklch/oklab que generan las clases de Tailwind 4.
const MUTED_TEXT_COLOR = "rgba(255, 255, 255, 0.7)";
const SOCIAL_ICON_COLOR = "rgba(255, 255, 255, 0.8)";

// Variantes de animación optimizadas
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: "easeOut" as const }
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: "backOut" as const }
  },
};

// Variantes específicas para el grid de tecnologías
const techContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

const techItemVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 10
    }
  }
};

const Hero: FC = () => {
  return (
    <section
      id="inicio"
      className="flex items-center py-12 sm:py-16 md:py-20 lg:min-h-screen bg-transparent relative"
    >
      <div className="max-w-7xl mx-auto px-4 w-full">
        <AnimatePresence>
          <SectionCard
            initial="hidden"
            whileInView="visible"
            exit="exit"
            variants={containerVariants}
            viewport={{ once: true, amount: 0.2 }}
          >

            {/* LAYOUT PRINCIPAL */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 md:gap-10">

              {/* CONTENIDO DE TEXTO */}
              <motion.div
                className="flex-1 text-center lg:text-left max-w-2xl"
                variants={itemVariants}
              >
                {/* SALUDO Y NOMBRE */}
                <motion.div className="mb-4 sm:mb-6" variants={itemVariants}>
                  <motion.span
                    className="inline-block px-4 py-2 bg-cyan-500/20 text-cyan-300 rounded-full text-sm font-medium mb-3 sm:mb-4"
                    whileHover={{ scale: 1.05 }}
                  >
                    👋 ¡Hola! Soy
                  </motion.span>

                  <motion.h1
                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight"
                    variants={itemVariants}
                  >
                    Marvin Vásquez López
                  </motion.h1>
                </motion.div>

                {/* ROL ACTUAL */}
                <motion.div
                  className="flex items-center justify-center lg:justify-start gap-2 mb-4 sm:mb-6"
                  variants={itemVariants}
                >
                  <FaCode className="text-cyan-400" />
                  <span className="text-lg sm:text-xl font-semibold text-cyan-300">
                    Analista Programador
                  </span>
                </motion.div>

                {/* INFORMACIÓN ADICIONAL */}
                <motion.div
                  className="mb-4 space-y-2 text-sm text-white/70"
                  variants={itemVariants}
                >
                  <div className="flex items-start gap-2">
                    <span className="text-cyan-400">🎓</span>
                    <p><strong className="text-white">Estudiante</strong> de Ingeniería en Sistemas con experiencia en desarrollo web y gestión empresarial apasionado por la tecnología. </p>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="text-yellow-400">💡</span>
                    <p><strong className="text-white">Filosofía:</strong> Siempre aprendiendo algo nuevo</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-blue-400">🔧</span>
                    <p><strong className="text-white">Actualmente:</strong> Especializándome en <strong className="text-cyan-300">React</strong> y mejorando mis habilidades</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-red-400">⚡</span>
                    <p><strong className="text-white">Dato curioso:</strong> Me encanta explorar nuevas tecnologías y resolver problemas complejos</p>
                  </div>
                </motion.div>

                {/* TECNOLOGÍAS PRINCIPALES - MINI TARJETAS */}
                <motion.div
                  className="mb-6 sm:mb-8"
                  variants={itemVariants}
                >
                  <p className="text-cyan-300 font-semibold text-sm mb-3 text-center lg:text-left">
                    🚀 Stack Tecnológico
                  </p>
                  <motion.div
                    className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3"
                    variants={techContainerVariants}
                  >
                    {heroStack.map((techId) => (
                      <motion.div
                        key={techId}
                        className={`flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 ${technologies[techId].hoverBorderClass} rounded-lg transition-all duration-300 group`}
                        variants={techItemVariants}
                        whileHover={{ scale: 1.05, y: -2 }}
                      >
                        <span className="text-xl group-hover:scale-110 transition-transform">
                          <TechIcon id={techId} />
                        </span>
                        <span className="text-white text-sm font-medium">{technologies[techId].label}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>

                {/* INFORMACIÓN DE CONTACTO */}
                <motion.div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8"
                  variants={itemVariants}
                >
                  <motion.div
                    className="flex items-center justify-center lg:justify-start gap-3"
                    style={{ color: MUTED_TEXT_COLOR }}
                    whileHover={{ scale: 1.02, color: "#22d3ee" }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-cyan-500/20">
                      <FaEnvelope className="text-xs text-cyan-400" />
                    </div>
                    <span className="text-sm">{contactEmail}</span>
                  </motion.div>

                  <motion.div
                    className="flex items-center justify-center lg:justify-start gap-3"
                    style={{ color: MUTED_TEXT_COLOR }}
                    whileHover={{ scale: 1.02, color: "#22d3ee" }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-cyan-500/20">
                      <FaMapMarkerAlt className="text-xs text-cyan-400" />
                    </div>
                    <span className="text-sm">Guazacapán, Guatemala</span>
                  </motion.div>
                </motion.div>

                {/* REDES SOCIALES */}
                <motion.div
                  className="flex gap-4 sm:gap-6 justify-center lg:justify-start"
                  variants={itemVariants}
                >
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.name} (se abre en una pestaña nueva)`}
                      className="text-2xl sm:text-3xl"
                      style={{ color: SOCIAL_ICON_COLOR }}
                      whileHover={{
                        scale: 1.3,
                        rotate: [0, -10, 10, 0],
                        color: social.hoverColor
                      }}
                      whileTap={{ scale: 0.9 }}
                      // spring solo admite 2 keyframes; el giro de 4 pasos usa tween.
                      transition={{ type: "spring", stiffness: 300, rotate: { type: "tween", duration: 0.5 } }}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </motion.div>
              </motion.div>

              {/* IMAGEN DE PERFIL */}
              <motion.div
                className="flex-shrink-0 order-first lg:order-last"
                variants={imageVariants}
              >
                <motion.div
                  className="relative group"
                  whileHover={{
                    scale: 1.05,
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {/* Efecto de aura animado */}
                  <motion.div
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-20 blur-xl"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />

                  {/* Imagen principal */}
                  <motion.img
                    src="/ImagenesPortafolio/foto-perfil.webp"
                    alt="Marvin Alexander Vásquez López"
                    width={512}
                    height={683}
                    fetchPriority="high"
                    decoding="async"
                    className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-64 lg:h-64 object-cover rounded-full border-4 shadow-2xl"
                    style={{ borderColor: "#67e8f9" }}
                    whileHover={{
                      borderColor: "#22d3ee",
                      boxShadow: "0 0 30px rgba(34, 211, 238, 0.5)"
                    }}
                  />

                  {/* Badge de estado */}
                  <motion.div
                    className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1, type: "spring", stiffness: 300 }}
                  >
                    <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-green-500 rounded-full border-2 sm:border-4 border-white shadow-lg">
                      <motion.div
                        className="w-2 h-2 sm:w-3 sm:h-3 bg-white rounded-full"
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>

            {/* CALL TO ACTION */}
            <motion.div
              className="text-center mt-8 sm:mt-10 lg:mt-12"
              variants={itemVariants}
            >
              <motion.button
                className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-semibold rounded-full shadow-lg text-sm sm:text-base transition-all duration-300"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 40px rgba(34, 211, 238, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Ver mis proyectos
              </motion.button>
            </motion.div>
          </SectionCard>
        </AnimatePresence>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 hidden lg:flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
      >
        <span className="text-xs">Scroll</span>
        <FaChevronDown />
      </motion.div>
    </section>
  );
};

export default Hero;
