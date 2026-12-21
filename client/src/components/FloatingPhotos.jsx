import { motion } from 'motion/react';

// Tres vistas de celular que flotan. Cada una muestra solo el inicio de la página
// que vas a publicar. Pon la dirección en `url` y se mostrará el inicio de esa página.
// No redirigen a ningún lado: son solo vista previa.
// Mientras `url` sea null, se muestra una invitación de ejemplo.
const tarjetas = [
  { alt: 'Vista previa 1', placeholder: '/catalogo/invitacion-1.svg', url: `https://tuinvitacionweb.com.mx/Mayela&Eduardo?tiw=Z1uF5`, className: 'left-0 top-20 -rotate-6', duracion: 6, retraso: 0 },
  { alt: 'Vista previa 2', placeholder: '/catalogo/invitacion-2.svg', url: `https://tuinvitacionweb.com.mx/Mayela&Eduardo?tiw=Z1uF5`, className: 'right-0 top-0 rotate-3', duracion: 7, retraso: 0.8 },
  { alt: 'Vista previa 3', placeholder: '/catalogo/invitacion-3.svg', url: `https://tuinvitacionweb.com.mx/Mayela&Eduardo?tiw=Z1uF5`, className: 'left-1/2 -translate-x-1/2 bottom-0 rotate-2', duracion: 5.5, retraso: 1.6 },
];

export default function FloatingPhotos() {
  return (
    <div className="relative mx-auto h-[28rem] w-full max-w-lg md:h-[32rem]">
      {tarjetas.map((t) => (
        <motion.div
          key={t.alt}
          aria-label={t.alt}
          className={`absolute w-32 md:w-40 pointer-events-none ${t.className}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1, y: [0, -18, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: t.retraso },
            scale: { duration: 0.6, delay: t.retraso },
            y: { duration: t.duracion, repeat: Infinity, ease: 'easeInOut', delay: t.retraso },
          }}
        >
          {/* Marco de celular */}
          <div className="rounded-[2rem] bg-stone-900 p-2 shadow-xl ring-1 ring-black/10">
            <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[1.5rem] bg-white">
              {t.url ? (
                <iframe
                  src={t.url}
                  title={t.alt}
                  tabIndex={-1}
                  scrolling="no"
                  className="absolute left-0 top-0 h-[210%] w-[210%] origin-top-left scale-[0.476] border-0"
                />
              ) : (
                <img src={t.placeholder} alt="" className="size-full object-cover object-top" />
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
