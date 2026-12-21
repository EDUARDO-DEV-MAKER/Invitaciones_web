import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Enlaces de la barra: cada uno apunta a una sección de la página.
// Para agregar o quitar secciones, edita este arreglo.
const navLinks = [
  { label: 'Paquetes', href: '#paquetes' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Diseños', href: '#disenos' },
];

export default function Navbar({ marca = 'cafe_invitaciones', onCotizar }) {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);

  return (
    <header className="sticky top-0 z-10 backdrop-blur bg-white/70 border-b">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-16">
        <a href="#" className="font-titulo text-2xl font-bold">{marca}</a>

        {/* Menú de escritorio */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-stone-600 hover:text-rose-500 transition">
              {l.label}
            </a>
          ))}
          <Button size="sm" onClick={onCotizar}>Cotizar</Button>
        </nav>

        {/* Botón hamburguesa (móvil) */}
        <button
          type="button"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
          aria-controls="menu-movil"
          onClick={() => setAbierto((v) => !v)}
          className="md:hidden inline-flex items-center justify-center size-10 rounded-md text-stone-700 hover:bg-stone-100"
        >
          {abierto ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* Menú móvil desplegable */}
      {abierto && (
        <nav id="menu-movil" className="md:hidden border-t bg-white/95 backdrop-blur">
          <ul className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={cerrar}
                  className="block py-3 text-stone-700 hover:text-rose-500 transition"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <Button
                className="w-full"
                onClick={() => {
                  cerrar();
                  onCotizar?.();
                }}
              >
                Cotizar
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
