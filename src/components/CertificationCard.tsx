import { useEffect, useId, useRef, useState, type FC, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import type { Certification } from "../data";

interface CertificationCardProps {
    certificacion: Certification;
}

const CertificationCard: FC<CertificationCardProps> = ({ certificacion }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const titleId = useId();

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    // Mientras el modal está abierto: Escape cierra, el fondo no hace scroll
    // y al cerrar el foco vuelve a la tarjeta que lo abrió.
    useEffect(() => {
        if (!isModalOpen) return;

        const trigger = triggerRef.current;
        const handleEscape = (e: globalThis.KeyboardEvent) => {
            if (e.key === "Escape") setIsModalOpen(false);
        };

        document.addEventListener("keydown", handleEscape);
        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "";
            trigger?.focus();
        };
    }, [isModalOpen]);

    // El botón de cerrar es el único elemento enfocable del diálogo,
    // así que Tab debe quedarse en él en lugar de salir a la página.
    const keepFocusInDialog = (e: KeyboardEvent<HTMLDivElement>) => {
        if (e.key === "Tab") {
            e.preventDefault();
            closeButtonRef.current?.focus();
        }
    };

    const modal = (
        <AnimatePresence>
            {isModalOpen && (
                <motion.div
                    className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={closeModal}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby={titleId}
                        className="relative max-w-5xl w-full max-h-full overflow-y-auto"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={keepFocusInDialog}
                    >
                        <button
                            ref={closeButtonRef}
                            type="button"
                            aria-label="Cerrar certificado"
                            className="absolute top-2 right-2 bg-black/60 hover:bg-black/80 backdrop-blur-md rounded-full p-3 ring-1 ring-white/20 transition-all z-10"
                            onClick={closeModal}
                        >
                            <svg
                                className="w-6 h-6 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>

                        <div className="bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden ring-1 ring-white/20">
                            <img
                                src={certificacion.imagen}
                                alt={certificacion.titulo}
                                className="w-full h-auto"
                            />
                        </div>

                        <div className="mt-4 text-center">
                            <h3 id={titleId} className="text-2xl font-bold text-white mb-2">
                                {certificacion.titulo}
                            </h3>
                            <p className="text-cyan-400">
                                {certificacion.institucion} • {certificacion.fecha}
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );

    return (
        <>
            <motion.article
                className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden ring-1 ring-white/10 hover:ring-cyan-400/50 transition-all duration-300 group cursor-pointer"
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={openModal}
            >
                {/* Imagen del certificado: el botón da acceso por teclado;
                    su clic burbujea al article, que abre el modal. */}
                <button
                    ref={triggerRef}
                    type="button"
                    aria-label={`Ver en grande: ${certificacion.titulo}`}
                    className="relative block w-full overflow-hidden h-64 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                    <div
                        className={`absolute inset-0 bg-gradient-to-br ${certificacion.color} opacity-20 group-hover:opacity-30 transition-opacity`}
                    />
                    <img
                        src={certificacion.imagen}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                        <svg
                            className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                            />
                        </svg>
                    </div>
                </button>

                <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">
                        {certificacion.titulo}
                    </h3>
                    <p className="text-cyan-400 text-sm mb-3">
                        {certificacion.institucion} • {certificacion.fecha}
                    </p>
                    <p className="text-white/70 text-sm leading-relaxed">
                        {certificacion.descripcion}
                    </p>
                </div>
            </motion.article>

            {createPortal(modal, document.body)}
        </>
    );
};

export default CertificationCard;
