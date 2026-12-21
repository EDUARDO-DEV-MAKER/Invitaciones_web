import { motion } from 'motion/react';

// Fotos que flotan suavemente. Cada una tiene `enlace`: pon ahí la URL de tu página cuando la tengas.
// Mientras sea '#', al hacer clic no pasa nada. Para usar tus fotos, ponlas en public/fotos/
// y cambia las rutas de `fotos`. Cada foto tiene su propio ritmo para que se vea natural.
const fotos = [
  { src: '/catalogo/invitacion-1.svg', alt: 'Invitación de boda', className: 'w-40 md:w-44 -rotate-6 left-4 top-14', duracion: 6, retraso: 0, enlace: '#' },
  { src: '/catalogo/invitacion-2.svg', alt: 'Invitación de XV años', className: 'w-40 md:w-44 rotate-3 right-4 top-0', duracion: 7, retraso: 0.8, enlace: '#' },
  { src: '/catalogo/invitacion-3.svg', alt: 'Invitación de bautizo', className: 'w-36 md:w-40 rotate-2 left-1/2 -translate-x-1/2 bottom-4', duracion: 5.5, retraso: 1.6, enlace: '#' },
];

export default function FloatingPhotos() {
  return (
    <div className="relative mx-auto h-[26rem] w-full max-w-md md:h-[30rem]">
      {fotos.map((f) => (
        <motion.a
          key={f.src}
          href={f.enlace}
          onClick={(e) => { if (f.enlace === '#') e.preventDefault(); }}
          aria-label={f.alt}
          className={`absolute rounded-2xl bg-white p-2 shadow-xl ring-1 ring-black/5 ${f.className}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1, y: [0, -18, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: f.retraso },
            scale: { duration: 0.6, delay: f.retraso },
            y: { duration: f.duracion, repeat: Infinity, ease: 'easeInOut', delay: f.retraso },
          }}
        >
          <img src={f.src} alt={f.alt} className="w-full rounded-xl object-cover" loading="lazy" />
        </motion.a>
      ))}
    </div>
  );
}
