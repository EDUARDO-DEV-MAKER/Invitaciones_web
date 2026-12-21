import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'motion/react';
import { Sparkles, Check, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Navbar from '@/components/Navbar';
import {
  Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter,
} from '@/components/ui/card';

// Catálogo de 10 invitaciones. Completa `imagen` (ruta en /public o URL) y `enlace` cuando las tengas.
const catalogo = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  nombre: `Invitación ${i + 1}`,
  imagen: `/catalogo/invitacion-${i + 1}.svg`,
  enlace: '#',
}));

// Ejemplos visuales de diseños (datos de muestra, no vienen de la API)
const disenos = [
  {
    id: 1,
    tipo: 'Boda',
    titulo: 'Ana & Luis',
    fecha: '15 · MAYO · 2027',
    lugar: 'Jardín Las Palmas',
    estilo: 'Clásico',
    nombreDiseno: 'Jardín clásico',
    descripcion: 'Tonos crema y dorado con tipografía elegante.',
    fondo: 'bg-gradient-to-b from-amber-50 to-stone-100',
    borde: 'border-amber-300',
    acento: 'text-amber-700',
    etiqueta: 'bg-amber-100 text-amber-800',
  },
  {
    id: 2,
    tipo: 'XV años',
    titulo: 'Sofía',
    fecha: '20 · JUNIO · 2027',
    lugar: 'Salón Imperial',
    estilo: 'Romántico',
    nombreDiseno: 'Rosa glam',
    descripcion: 'Rosa pastel con detalles brillantes.',
    fondo: 'bg-gradient-to-b from-rose-100 to-pink-50',
    borde: 'border-rose-300',
    acento: 'text-rose-500',
    etiqueta: 'bg-rose-100 text-rose-700',
  },
  {
    id: 3,
    tipo: 'Bautizo',
    titulo: 'Mateo',
    fecha: '8 · OCTUBRE · 2027',
    lugar: 'Parroquia San José',
    estilo: 'Minimalista',
    nombreDiseno: 'Blanco sereno',
    descripcion: 'Azul suave y líneas limpias para un día tranquilo.',
    fondo: 'bg-gradient-to-b from-sky-50 to-white',
    borde: 'border-sky-200',
    acento: 'text-sky-700',
    etiqueta: 'bg-sky-100 text-sky-800',
  },
  {
    id: 4,
    tipo: 'Cumpleaños',
    titulo: 'Valeria',
    fecha: '3 · AGOSTO · 2027',
    lugar: 'Casa Club Los Pinos',
    estilo: 'Divertido',
    nombreDiseno: 'Fiesta vibrante',
    descripcion: 'Colores intensos y un estilo juvenil y alegre.',
    fondo: 'bg-gradient-to-b from-violet-100 to-fuchsia-50',
    borde: 'border-violet-300',
    acento: 'text-violet-700',
    etiqueta: 'bg-violet-100 text-violet-800',
  },
];

export default function App() {
  const [paquetes, setPaquetes] = useState([]);

  useEffect(() => {
    axios.get('/api/paquetes').then(res => setPaquetes(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 via-white to-rose-50">
      <Navbar marca="cafe_invitaciones" />

      {/* Portada */}
      <section className="relative overflow-hidden">
        {/* Halo decorativo de fondo */}
        <div className="pointer-events-none absolute -top-32 -right-32 size-[32rem] rounded-full bg-rose-200/40 blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-32 grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <Badge variant="secondary" className="mb-6">✨ Invitaciones digitales</Badge>
            <h1 className="font-titulo text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-800 leading-tight">
              Tu evento
              <span className="block font-script text-rose-400 text-5xl sm:text-6xl lg:text-7xl font-normal mt-2">
                inolvidable
              </span>
              desde el primer mensaje.
            </h1>
            <p className="mt-6 text-stone-500 max-w-xl mx-auto lg:mx-0 text-lg">
              Una invitación elegante que tus invitados abren desde WhatsApp, con mapa,
              cuenta regresiva y confirmación de asistencia.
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

          {/* Maqueta de celular con una invitación de ejemplo */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative mx-auto w-full max-w-xs sm:max-w-sm"
          >
            <div className="relative rounded-[2.5rem] bg-stone-900 p-3 shadow-2xl ring-1 ring-black/10">
              <div className="rounded-[2rem] overflow-hidden bg-white aspect-[9/16]">
                <img
                  src="/catalogo/invitacion-1.svg"
                  alt="Ejemplo de invitación digital"
                  className="size-full object-cover"
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -right-2 sm:-right-8 top-16 flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 shadow-lg"
            >
              <Check className="size-4 text-emerald-600" />
              <span className="text-sm font-semibold text-stone-700">RSVP recibido</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className="absolute -left-2 sm:-left-10 bottom-20 flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 shadow-lg"
            >
              <MessageCircle className="size-4 text-rose-500" />
              <span className="text-sm font-semibold text-stone-700">Lista para enviar</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Catálogo: 10 invitaciones (espacios listos para tus páginas) */}
      <section id="catalogo" className="max-w-6xl mx-auto px-6 pb-24">
        <div className="text-center mb-12">
          <h2 className="font-titulo text-3xl md:text-4xl font-bold text-stone-800">Catálogo de invitaciones</h2>
          <p className="text-stone-500 mt-2">Explora las 10 invitaciones disponibles</p>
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
      </section>

      {/* Diseños */}
      <section id="disenos" className="max-w-6xl mx-auto px-6 pb-24">
        <div className="text-center mb-12">
          <h2 className="font-titulo text-3xl md:text-4xl font-bold text-stone-800">Diseños para cada evento</h2>
          <p className="text-stone-500 mt-2">Cada invitación se adapta a los colores y el estilo de tu celebración</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {disenos.map((d, i) => (
            <motion.article
              key={d.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div
                className={`relative aspect-[3/4] rounded-2xl ${d.fondo} shadow-md ring-1 ring-black/5 overflow-hidden flex flex-col items-center justify-center text-center p-6 transition group-hover:-translate-y-1 group-hover:shadow-xl`}
              >
                <div className={`absolute inset-3 rounded-xl border ${d.borde} pointer-events-none`} />
                <p className={`text-xs tracking-[0.3em] uppercase ${d.acento}`}>{d.tipo}</p>
                <p className={`font-script text-5xl mt-3 ${d.acento}`}>{d.titulo}</p>
                <p className="font-titulo text-stone-700 mt-3 text-sm">{d.fecha}</p>
                <p className="text-stone-500 text-xs mt-1">{d.lugar}</p>
                <span className={`mt-6 text-[11px] px-3 py-1 rounded-full ${d.etiqueta}`}>{d.estilo}</span>
              </div>
              <h3 className="font-titulo text-lg font-bold text-stone-800 mt-4">{d.nombreDiseno}</h3>
              <p className="text-sm text-stone-500">{d.descripcion}</p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Paquetes */}
      <section id="paquetes" className="max-w-6xl mx-auto px-6 pb-24">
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
                <Card className={`h-full flex flex-col text-center ${destacado ? 'border-rose-300 shadow-xl lg:scale-105' : 'shadow-sm'}`}>
                  <CardHeader className="items-center">
                    {destacado && <Badge className="mx-auto mb-2 bg-rose-400">Más vendido</Badge>}
                    <CardTitle className="font-titulo text-2xl">{p.nombre}</CardTitle>
                    <CardDescription>{p.descripcion}</CardDescription>
                  </CardHeader>

                  <CardContent className="flex-1 flex flex-col items-center gap-4">
                    <p className="text-5xl font-bold text-stone-800">
                      ${Number(p.precio).toFixed(0)}
                      <span className="text-base font-normal text-stone-500"> MXN</span>
                    </p>
                    <ul className="text-sm text-stone-600 space-y-2 text-left">
                      <li className="flex gap-2"><Check className="size-4 text-rose-400 mt-0.5" /> Diseño responsive</li>
                      <li className="flex gap-2"><Check className="size-4 text-rose-400 mt-0.5" /> Enlace para WhatsApp</li>
                      <li className="flex gap-2"><Check className="size-4 text-rose-400 mt-0.5" /> Soporte personalizado</li>
                    </ul>
                  </CardContent>

                  <CardFooter>
                    <Button className="w-full" size="lg" variant={destacado ? 'default' : 'outline'}>Lo quiero</Button>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Cotizar (aquí irá el contacto por WhatsApp) */}
      <section id="cotizar" className="max-w-3xl mx-auto px-6 pb-24 text-center scroll-mt-20">
        <h2 className="font-titulo text-3xl md:text-4xl font-bold text-stone-800">Cotizar</h2>
        <p className="text-stone-500 mt-2">Pronto podrás pedir tu cotización por WhatsApp</p>
      </section>
    </div>
  );
}