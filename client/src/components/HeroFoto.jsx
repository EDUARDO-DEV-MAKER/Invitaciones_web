import { motion, useScroll, useTransform } from 'motion/react';
import { Sparkles } from 'lucide-react';

// Portada: foto grande de fondo que se desvanece hacia el fondo claro,
// texto con tipografía serif y acento en script, y un teléfono con la invitación.
// Para cambiar la foto, reemplaza public/fotos/hero.jpg.
export default function HeroFoto() {
  const { scrollY } = useScroll();
  const desplazamiento = useTransform(scrollY, [0, 700], [0, 90]);

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50 via-white to-brand-50">
      {/* Foto grande de fondo, desvanecida hacia la izquierda */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cover bg-center bg-gradient-to-br from-brand-100 to-brand-200"
        style={{
          backgroundImage: "url('/fotos/hero.jpg')",
          y: desplazamiento,
          maskImage: 'linear-gradient(to right, transparent 0%, black 45%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 45%)',
        }}
      />
      {/* Capa suave para que el texto siempre se lea */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-white/90 via-white/60 to-transparent" />

      <div className="relative max-w-6xl mx-auto w-full px-6 py-20 md:py-28 grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <h1 className="font-titulo text-5xl sm:text-6xl lg:text-6xl font-normal text-stone-800 whitespace-nowrap leading-tight">
            Invitaciones Web
          </h1>
          <span className="block font-script text-brand-600 text-4xl sm:text-5xl lg:text-6xl mt-2">
            para Bodas y XV Años
          </span>
          <p className="mt-6 text-stone-600 max-w-xl mx-auto lg:mx-0 text-lg font-titulo">
            Diseños hermosos, modernos y personalizados para compartir un momento tan especial.
          </p>
          <div className="flex justify-center lg:justify-start mt-10">
            <a
              href="#catalogo"
              className="inline-flex items-center gap-2 rounded-full bg-brand-500 hover:bg-brand-600 px-8 py-4 font-semibold text-white shadow-lg shadow-brand-500/30 transition"
            >
              <Sparkles className="size-4" /> Ver catálogo <span aria-hidden="true">→</span>
            </a>
          </div>
        </motion.div>

        {/* Teléfono con la invitación */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 4 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mx-auto w-full max-w-xs"
        >
          <div className="rounded-[2.5rem] bg-stone-900 p-3 shadow-2xl ring-1 ring-black/10">
            <div className="rounded-[2rem] overflow-hidden bg-white aspect-[9/16]">
              <img src="/catalogo/invitacion-2.svg" alt="Ejemplo de invitación digital" className="size-full object-cover" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
