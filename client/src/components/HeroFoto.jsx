import { motion, useScroll, useTransform } from 'motion/react';
import { Sparkles, MessageCircle } from 'lucide-react';
import FloatingPhotos from '@/components/FloatingPhotos';

// Portada con foto de fondo. La imagen se mueve un poco al bajar (parallax)
// y el sombreado se oscurece poco a poco conforme el usuario baja.
// Para cambiar la foto, reemplaza public/fotos/hero.jpg.
export default function HeroFoto() {
  const { scrollY } = useScroll();
  const sombra = useTransform(scrollY, [0, 700], [0.35, 0.85]);
  const desplazamiento = useTransform(scrollY, [0, 700], [0, 120]);

  return (
    <section className="relative isolate overflow-hidden min-h-[90vh] flex items-center bg-stone-800">
      {/* Foto de fondo con parallax */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center bg-gradient-to-br from-stone-700 via-stone-800 to-stone-900"
        style={{ backgroundImage: "url('/fotos/hero.jpg')", y: desplazamiento }}
      />

      {/* Sombreado que se intensifica al bajar */}
      <motion.div aria-hidden="true" className="absolute inset-0 -z-10 bg-stone-950" style={{ opacity: sombra }} />

      <div className="relative max-w-6xl mx-auto w-full px-6 py-24 grid items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left text-white"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-brand-300">Invitaciones web</p>
          <h1 className="font-titulo text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mt-4">
            Invitaciones web
            <span className="block font-script text-brand-400 text-5xl sm:text-6xl lg:text-7xl font-normal mt-2">
              para tu evento
            </span>
          </h1>
          <p className="mt-6 text-stone-200 max-w-xl mx-auto lg:mx-0 text-lg">
            Diseñamos invitaciones digitales elegantes para bodas, XV años, bautizos y cumpleaños.
            Tus invitados las abren desde WhatsApp, con mapa y cuenta regresiva.
          </p>
          <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-10">
            <a
              href="#catalogo"
              className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3 font-semibold text-stone-900 hover:bg-brand-400 transition"
            >
              <Sparkles className="size-4" /> Ver catálogo
            </a>
            <a
              href="#cotizar"
              className="inline-flex items-center gap-2 rounded-full border border-white/60 px-7 py-3 font-semibold text-white hover:bg-white/10 transition"
            >
              <MessageCircle className="size-4" /> Cotizar por WhatsApp
            </a>
          </div>
        </motion.div>

        <FloatingPhotos />
      </div>
    </section>
  );
}
