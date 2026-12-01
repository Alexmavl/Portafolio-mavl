import React from 'react';
import { MotionConfig, motion } from "framer-motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";

const App: React.FC = () => {
  return (
    // reducedMotion="user": si el sistema pide reducir movimiento, Framer Motion
    // omite desplazamientos, escalas y giros y conserva solo los fundidos.
    <MotionConfig reducedMotion="user">
      {/* Efectos visuales */}
      <div className="space-meteors" aria-hidden="true"></div>
      <div className="star-particles" aria-hidden="true"></div>

      <Header />

      <main className="pt-28 md:pt-24 relative z-20">
        <Hero />
        <About />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      <motion.footer
        className="relative z-20 text-center text-white/60 text-sm py-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        © {new Date().getFullYear()} Marvin Alexander Vásquez López. Todos los derechos reservados.
      </motion.footer>
    </MotionConfig>
  );
};

export default App;
