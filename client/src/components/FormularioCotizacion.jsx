import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { linkWhatsApp } from '@/lib/whatsapp';

const tiposEvento = ['Boda', 'XV años', 'Bautizo', 'Cumpleaños', 'Otro'];

const campoBase =
  'w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-stone-800 placeholder:text-stone-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200';

// Formulario que arma un mensaje y lo envía por WhatsApp para cotizar.
export default function FormularioCotizacion() {
  const [datos, setDatos] = useState({ nombre: '', tipo: 'Boda', fecha: '', mensaje: '' });
  const [error, setError] = useState('');

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const enviar = (e) => {
    e.preventDefault();
    if (!datos.nombre.trim()) {
      setError('Escribe tu nombre para poder cotizar.');
      return;
    }
    setError('');
    const fecha = datos.fecha
      ? new Date(datos.fecha + 'T00:00:00').toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })
      : 'Por definir';
    const texto = [
      'Hola, quiero cotizar una invitación web.',
      `Nombre: ${datos.nombre.trim()}`,
      `Tipo de evento: ${datos.tipo}`,
      `Fecha del evento: ${fecha}`,
      datos.mensaje.trim() ? `Detalles: ${datos.mensaje.trim()}` : null,
    ].filter(Boolean).join('\n');
    window.open(linkWhatsApp(texto), '_blank', 'noopener');
  };

  return (
    <form onSubmit={enviar} className="mt-10 grid gap-4 text-left md:grid-cols-2">
      <div className="md:col-span-1">
        <label htmlFor="nombre" className="block text-sm font-medium text-stone-700 mb-1">Tu nombre</label>
        <input id="nombre" name="nombre" value={datos.nombre} onChange={cambiar} placeholder="Ana Pérez" className={campoBase} />
      </div>

      <div>
        <label htmlFor="tipo" className="block text-sm font-medium text-stone-700 mb-1">Tipo de evento</label>
        <select id="tipo" name="tipo" value={datos.tipo} onChange={cambiar} className={campoBase}>
          {tiposEvento.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="fecha" className="block text-sm font-medium text-stone-700 mb-1">Fecha del evento</label>
        <input id="fecha" type="date" name="fecha" value={datos.fecha} onChange={cambiar} className={campoBase} />
      </div>

      <div className="md:col-span-2">
        <label htmlFor="mensaje" className="block text-sm font-medium text-stone-700 mb-1">Detalles (opcional)</label>
        <textarea id="mensaje" name="mensaje" rows={3} value={datos.mensaje} onChange={cambiar} placeholder="Lugar, número de invitados, estilo que te gusta…" className={campoBase} />
      </div>

      {error && <p className="md:col-span-2 text-sm text-red-600">{error}</p>}

      <div className="md:col-span-2 text-center">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-brand-500 hover:bg-brand-600 px-8 py-3 text-sm font-semibold text-stone-900 shadow-lg shadow-brand-500/30 transition"
        >
          <MessageCircle className="size-4" /> Enviar cotización por WhatsApp
        </button>
      </div>
    </form>
  );
}
