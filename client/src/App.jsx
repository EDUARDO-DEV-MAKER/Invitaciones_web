import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'motion/react';
import { Heart, Sparkles, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter,
} from '@/components/ui/card';

export default function App() {
  const [paquetes, setPaquetes] = useState([]);

  useEffect(() => {
    axios.get('/api/paquetes').then(res => setPaquetes(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 via-white to-rose-50">
      {/* Menú */}
      <header className="sticky top-0 z-10 backdrop-blur bg-white/70 border-b">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-16">
          <span className="font-titulo text-2xl font-bold">cafe_invitaciones</span>
          <Button size="sm">Cotizar</Button>
        </div>
      </header>

      {/* Portada */}
      <section className="max-w-3xl mx-auto text-center px-6 pt-20 pb-24 md:pt-28 md:pb-32">
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Badge variant="secondary" className="mb-6">✨ Invitaciones digitales</Badge>
          <p className="font-script text-5xl md:text-7xl text-rose-400">Tu evento, inolvidable</p>
          <h1 className="font-titulo text-3xl md:text-5xl font-bold mt-4 text-stone-800">
            Bodas, XV años y más
          </h1>
          <p className="mt-5 text-stone-500 max-w-xl">
            Una invitación elegante que tus invitados abren desde WhatsApp, con mapa,
            cuenta regresiva y confirmación de asistencia.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Button size="lg" asChild>
              <a href="#paquetes"><Heart /> Ver paquetes</a>
            </Button>
            <Button size="lg" variant="outline"><Sparkles /> Ver ejemplos</Button>
          </div>
        </motion.div>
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
    </div>
  );
}