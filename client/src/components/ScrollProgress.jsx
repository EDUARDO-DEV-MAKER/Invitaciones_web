import { motion, useScroll, useSpring } from 'motion/react';

// Barra delgada arriba que muestra cuánto de la página se ha recorrido.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const escala = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: escala }}
      className="fixed top-0 left-0 right-0 z-50 h-1 origin-left bg-brand-500"
    />
  );
}
