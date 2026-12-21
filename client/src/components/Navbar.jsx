import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

// Enlaces de la barra: cada uno apunta a una sección de la página.
// Para agregar o quitar secciones, edita este arreglo.
const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Paquetes', href: '#paquetes' },
  { label: 'Cotizar', href: '#cotizar' },
];

export default function Navbar({ marca = 'cafe_invitaciones' }) {
  const [abierto, setAbierto] = useState(false);
  const [desplazado, setDesplazado] = useState(false);

  // Agrega sombra a la barra cuando la página ya no está arriba del todo
  useEffect(() => {
    const onScroll = () => setDesplazado(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const cerrar = () => setAbierto(false);

  return (
    <>
    <header className={`sticky top-0 z-10 backdrop-blur bg-white/80 border-b transition-shadow duration-300 ${desplazado ? 'shadow-md' : 'shadow-none'}`}>
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-16">
        <a href="#" aria-label={marca} className="inline-flex items-center">
          <img src="/brand/logo.webp" alt={marca} className="h-12 w-auto mix-blend-multiply" />
        </a>

        {/* Menú de escritorio */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-sm font-medium text-stone-600 hover:text-stone-900 transition after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-brand-500 after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Botón hamburguesa (móvil) */}
        <button
          type="button"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
          aria-controls="menu-lateral"
          onClick={() => setAbierto((v) => !v)}
          className="md:hidden inline-flex items-center justify-center size-10 rounded-md text-stone-700 hover:bg-stone-100"
        >
          {abierto ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
    </header>

      {/* Panel lateral (móvil): se desliza desde la derecha, fuera de la barra para que fixed funcione */}
      <div
        className={`md:hidden fixed inset-0 z-20 bg-black/30 transition-opacity ${
          abierto ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={cerrar}
        aria-hidden="true"
      />
      <nav
        id="menu-lateral"
        className={`md:hidden fixed top-0 right-0 z-30 h-full w-64 bg-white shadow-xl p-6 transition-transform duration-300 ${
          abierto ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-end mb-6">
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={cerrar}
            className="inline-flex items-center justify-center size-10 rounded-md text-stone-700 hover:bg-stone-100"
          >
            <X className="size-6" />
          </button>
        </div>
        <ul className="flex flex-col gap-1">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={cerrar}
                className="block py-3 text-stone-700 hover:text-brand-700 transition"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
