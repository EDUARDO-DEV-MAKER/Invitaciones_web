import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'motion/react';
import { Sparkles, Check, MessageCircle, Palette, Smartphone, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Navbar from '@/components/Navbar';
import Reveal from '@/components/Reveal';
import ScrollProgress from '@/components/ScrollProgress';
import {
  Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter,
} from '@/components/ui/card';

// Catálogo de 10 invitaciones. Cambia `imagen` y `enlace` cuando tengas los diseños reales.
const catalogo = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  nombre: `Invitación ${i + 1}`,
  imagen: `/catalogo/invitacion-${i + 1}.svg`,
  enlace: '#',
}));

const servicios = [
  {
    icono: Palette,
    titulo: 'Diseño a tu medida',
    texto: 'Elegimos colores, tipografía y estilo según el tipo de evento y tu gusto.',
  },
  {
    icono: Smartphone,
    titulo: 'Se ve bien en el celular',
    texto: 'Tus invitados abren la invitación desde cualquier teléfono, sin descargar nada.',
  },
  {
    icono: Share2,
    titulo: 'Compártela por WhatsApp',
    texto: 'Un enlace listo para enviar, con mapa, cuenta regresiva y confirmación de asistencia.',
  },
];

const pasos = [
  { numero: '01', titulo: 'Elige un diseño', texto: 'Revisa el catálogo o pídenos una propuesta para tu evento.' },
  { numero: '02', titulo: 'Envíanos tus datos', texto: 'Nombres, fecha, lugar, mapa y el mensaje que quieres mostrar.' },
  { numero: '03', titulo: 'Comparte tu invitación', texto: 'Te entregamos el enlace listo para mandar a tus invitados.' },
];

const preguntas = [
  {
    pregunta: '¿Cuánto tiempo tarda una invitación?',
    respuesta: 'Depende del paquete. Con los datos completos, la mayoría está lista en pocos días.',
  },
  {
    pregunta: '¿Puedo hacer cambios después?',
    respuesta: 'Sí. Puedes pedir correcciones de fecha, lugar o texto antes del evento.',
  },
  {
    pregunta: '¿Mis invitados necesitan instalar algo?',
    respuesta: 'No. La invitación se abre directamente en el navegador del teléfono.',
  },
  {
    pregunta: '¿Cómo puedo pagar?',
    respuesta: 'Te confirmamos las opciones de pago al cotizar por WhatsApp.',
  },
];

export default function App() {
  const [paquetes, setPaquetes] = useState([]);

  useEffect(() => {
    axios.get('/api/paquetes').then(res => setPaquetes(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 via-white to-brand-50">
      <ScrollProgress />
      <Navbar marca="cafe_invitaciones" />

      {/* Portada */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 -right-32 size-[32rem] rounded-full bg-brand-200/40 blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-32 grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h1 className="font-titulo text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-800 leading-tight">
              Invitaciones web
              <span className="block font-script text-brand-500 text-5xl sm:text-6xl lg:text-7xl font-normal mt-2">
                para tu evento
              </span>
            </h1>
            <p className="mt-6 text-stone-500 max-w-xl mx-auto lg:mx-0 text-lg">
              Diseñamos invitaciones digitales elegantes para bodas, XV años, bautizos y cumpleaños.
              Tus invitados las abren desde WhatsApp, con mapa y cuenta regresiva.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-10">
              <Button size="lg" asChild>
                <a href="#catalogo"><Sparkles /> Ver catálogo</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#cotizar"><MessageCircle /> Cotizar por WhatsApp</a>
              </Button>
            </div>
          </motion.div>

          {/* Tarjeta decorativa, más pequeña */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="mx-auto w-full max-w-xs"
          >
            <div className="rounded-3xl bg-gradient-to-b from-brand-100 to-white p-8 text-center shadow-xl ring-1 ring-black/5">
              <p className="text-xs tracking-[0.3em] uppercase text-brand-700">Bodas · XV años</p>
              <p className="font-script text-6xl text-brand-500 mt-4">Hola</p>
              <p className="font-titulo text-stone-700 mt-4">Te invitamos a celebrar</p>
              <div className="mx-auto mt-6 h-px w-16 bg-brand-300" />
              <p className="text-sm text-stone-500 mt-4">Tu fecha · Tu lugar · Tu mensaje</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="max-w-6xl mx-auto px-6 pb-24">
        <Reveal>
        <div className="text-center mb-12">
          <h2 className="font-titulo text-3xl md:text-4xl font-bold text-stone-800">Lo que incluye tu invitación</h2>
          <p className="text-stone-500 mt-2">Todo lo necesario para invitar con estilo</p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {servicios.map((s) => (
            <div key={s.titulo} className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-black/5">
              <s.icono className="size-8 text-brand-500" />
              <h3 className="font-titulo text-xl font-bold text-stone-800 mt-5">{s.titulo}</h3>
              <p className="text-stone-500 mt-2">{s.texto}</p>
            </div>
          ))}
        </div>
        </Reveal>
            </section>

      {/* Proceso */}
      <section id="proceso" className="max-w-6xl mx-auto px-6 pb-24">
        <Reveal>
        <div className="text-center mb-12">
          <h2 className="font-titulo text-3xl md:text-4xl font-bold text-stone-800">Cómo funciona</h2>
          <p className="text-stone-500 mt-2">Tres pasos para tener tu invitación lista</p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {pasos.map((p) => (
            <div key={p.numero}>
              <p className="font-script text-5xl text-brand-500">{p.numero}</p>
              <h3 className="font-titulo text-xl font-bold text-stone-800 mt-2">{p.titulo}</h3>
              <p className="text-stone-500 mt-2">{p.texto}</p>
            </div>
          ))}
        </div>
        </Reveal>
            </section>

      {/* Catálogo */}
      <section id="catalogo" className="max-w-6xl mx-auto px-6 pb-24">
        <Reveal>
        <div className="text-center mb-12">
          <h2 className="font-titulo text-3xl md:text-4xl font-bold text-stone-800">Catálogo de invitaciones</h2>
          <p className="text-stone-500 mt-2">Explora nuestros diseños</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {catalogo.map((c, i) => (
            <motion.a
              key={c.id}
              href={c.enlace}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 5) * 0.08 }}
              className="group block"
            >
              <div className="aspect-[3/4] rounded-2xl bg-stone-100 ring-1 ring-black/5 shadow-sm flex items-center justify-center overflow-hidden transition group-hover:-translate-y-1 group-hover:shadow-xl">
                {c.imagen ? (
                  <img src={c.imagen} alt={c.nombre} className="size-full object-cover" />
                ) : (
                  <span className="font-titulo text-stone-400 text-sm">Página {c.id}</span>
                )}
              </div>
              <h3 className="font-titulo text-base font-bold text-stone-800 mt-3">{c.nombre}</h3>
            </motion.a>
          ))}
        </div>
        </Reveal>
            </section>

      {/* Paquetes */}
      <section id="paquetes" className="max-w-6xl mx-auto px-6 pb-24">
        <Reveal>
        <div className="text-center mb-12">
          <h2 className="font-titulo text-3xl md:text-4xl font-bold text-stone-800">Paquetes</h2>
          <p className="text-stone-500 mt-2">Elige el que mejor se adapte a tu evento</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
          {paquetes.map((p, i) => {
            const destacado = i === 1;
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
              >
                <Card className={`h-full flex flex-col text-center ${destacado ? 'border-brand-300 shadow-xl lg:scale-105' : 'shadow-sm'}`}>
                  <CardHeader className="items-center">
                    {destacado && <Badge className="mx-auto mb-2 bg-brand-500">Más vendido</Badge>}
                    <CardTitle className="font-titulo text-2xl">{p.nombre}</CardTitle>
                    <CardDescription>{p.descripcion}</CardDescription>
                  </CardHeader>

                  <CardContent className="flex-1 flex flex-col items-center gap-4">
                    <p className="text-5xl font-bold text-stone-800">
                      ${Number(p.precio).toFixed(0)}
                      <span className="text-base font-normal text-stone-500"> MXN</span>
                    </p>
                    <ul className="text-sm text-stone-600 space-y-2 text-left">
                      <li className="flex gap-2"><Check className="size-4 text-brand-500 mt-0.5" /> Diseño responsive</li>
                      <li className="flex gap-2"><Check className="size-4 text-brand-500 mt-0.5" /> Enlace para WhatsApp</li>
                      <li className="flex gap-2"><Check className="size-4 text-brand-500 mt-0.5" /> Soporte personalizado</li>
                    </ul>
                  </CardContent>

                  <CardFooter>
                    <Button className="w-full" size="lg" variant={destacado ? 'default' : 'outline'} asChild>
                      <a href="#cotizar">Lo quiero</a>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </div>
        </Reveal>
            </section>

      {/* Preguntas frecuentes */}
      <section id="faq" className="max-w-3xl mx-auto px-6 pb-24">
        <Reveal>
        <div className="text-center mb-12">
          <h2 className="font-titulo text-3xl md:text-4xl font-bold text-stone-800">Preguntas frecuentes</h2>
        </div>
        <div className="divide-y divide-stone-200 rounded-2xl bg-white ring-1 ring-black/5 shadow-sm">
          {preguntas.map((f) => (
            <details key={f.pregunta} className="group p-6">
              <summary className="cursor-pointer list-none flex items-center justify-between font-semibold text-stone-800">
                {f.pregunta}
                <span className="text-brand-500 transition group-open:rotate-45 text-2xl leading-none">+</span>
              </summary>
              <p className="text-stone-500 mt-3">{f.respuesta}</p>
            </details>
          ))}
        </div>
        </Reveal>
            </section>

      {/* Cotizar */}
      <section id="cotizar" className="max-w-4xl mx-auto px-6 pb-24 scroll-mt-20">
        <Reveal>
        <div className="rounded-3xl bg-white px-8 py-14 text-center ring-1 ring-stone-200 shadow-sm">
          <div className="mx-auto h-1 w-16 rounded-full bg-brand-500" />
          <h2 className="font-titulo text-3xl md:text-4xl font-bold text-stone-900 mt-8">
            ¿Listo para tu invitación?
          </h2>
          <p className="text-stone-500 mt-3 max-w-xl mx-auto">
            Cuéntanos sobre tu evento y te enviamos una cotización personalizada.
          </p>
          <span
            aria-disabled="true"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-500 px-8 py-3 text-sm font-semibold text-stone-900 opacity-90"
          >
            <MessageCircle className="size-4" /> Cotizar por WhatsApp
          </span>
          <p className="mt-3 text-xs text-stone-400">Disponible próximamente</p>
        </div>
        </Reveal>
            </section>

      {/* Pie de página */}
      <footer className="border-t border-brand-200 bg-brand-50 text-stone-700">
        <div className="max-w-6xl mx-auto px-6 py-14 grid gap-12 md:grid-cols-3">
          <div>
            <img src="/brand/logo.webp" alt="cafe_invitaciones" className="h-16 w-auto mix-blend-multiply" />
            <p className="mt-5 text-sm text-stone-600 max-w-xs">
              Invitaciones web elegantes para bodas, XV años, bautizos y cumpleaños.
            </p>
          </div>

          <div>
            <h3 className="font-titulo text-lg font-bold text-stone-900">Explora</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href="#servicios" className="hover:text-brand-700 transition">Servicios</a></li>
              <li><a href="#catalogo" className="hover:text-brand-700 transition">Catálogo</a></li>
              <li><a href="#paquetes" className="hover:text-brand-700 transition">Paquetes</a></li>
              <li><a href="#faq" className="hover:text-brand-700 transition">Preguntas frecuentes</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-titulo text-lg font-bold text-stone-900">Contacto</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href="#cotizar" className="hover:text-brand-700 transition">Cotizar por WhatsApp</a></li>
              <li className="text-stone-500">Horario de atención: próximamente</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-200">
          <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-500">
            <p>© {new Date().getFullYear()} cafe_invitaciones. Todos los derechos reservados.</p>
            <p>Hecho para celebrar momentos.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
