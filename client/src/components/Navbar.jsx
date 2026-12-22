import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight, MessageCircle } from 'lucide-react';

// Enlaces de la barra: cada uno apunta a una sección de la página.
// Para agregar o quitar secciones, edita este arreglo.
const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Paquetes', href: '#paquetes' },
];

const claseEnlace =
  'relative text-sm font-medium text-stone-600 hover:text-stone-900 transition after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-brand-500 after:transition-all hover:after:w-full';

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

  // Bloquea el scroll de la página mientras el panel móvil está abierto
  useEffect(() => {
    document.body.style.overflow = abierto ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [abierto]);

  const cerrar = () => setAbierto(false);

  return (
    <>
      <header
        className={`sticky top-0 z-10 backdrop-blur-md bg-white/85 border-b border-brand-100 transition-shadow duration-300 ${
          desplazado ? 'shadow-md shadow-brand-900/5' : 'shadow-none'
        }`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-16">
          <a href="#" aria-label={marca} className="inline-flex items-center">
            <img src="/brand/logo.webp" alt={marca} className="h-12 w-auto mix-blend-multiply" />
          </a>

          {/* Menú de escritorio */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className={claseEnlace}>
                {l.label}
              </a>
            ))}
            <a
              href="#cotizar"
              className="inline-flex items-center gap-2 rounded-full bg-brand-500 hover:bg-brand-600 px-5 py-2 text-sm font-semibold text-stone-900 shadow-md shadow-brand-500/25 transition"
            >
              Cotizar
            </a>
          </nav>

          {/* Botón hamburguesa (móvil) */}
          <button
            type="button"
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={abierto}
            aria-controls="menu-lateral"
            onClick={() => setAbierto((v) => !v)}
            className="md:hidden inline-flex items-center justify-center size-10 rounded-full bg-brand-50 text-brand-700 hover:bg-brand-100 transition"
          >
            {abierto ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      {/* Fondo oscuro del panel móvil */}
      <div
        className={`md:hidden fixed inset-0 z-20 bg-stone-900/40 backdrop-blur-sm transition-opacity duration-300 ${
          abierto ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={cerrar}
        aria-hidden="true"
      />

      {/* Panel lateral móvil: se desliza desde la derecha */}
      <nav
        id="menu-lateral"
        aria-label="Menú principal"
        className={`md:hidden fixed top-0 right-0 z-30 flex h-full w-72 flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          abierto ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 h-16 border-b border-brand-100">
          <img src="/brand/logo.webp" alt={marca} className="h-10 w-auto mix-blend-multiply" />
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={cerrar}
            className="inline-flex items-center justify-center size-10 rounded-full bg-brand-50 text-brand-700 hover:bg-brand-100 transition"
          >
            <X className="size-5" />
          </button>
        </div>

        <ul className="flex-1 overflow-y-auto px-4 py-6 flex flex-col gap-1">
          {navLinks.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={cerrar}
                className="group flex items-center justify-between rounded-xl px-4 py-4 text-stone-700 hover:bg-brand-50 hover:text-brand-700 transition"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-script text-xl text-brand-400">0{i + 1}</span>
                  <span className="font-titulo text-lg">{l.label}</span>
                </span>
                <ArrowRight className="size-4 text-brand-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition" />
              </a>
            </li>
          ))}
        </ul>

        <div className="p-6 border-t border-brand-100 bg-brand-50/50">
          <a
            href="#cotizar"
            onClick={cerrar}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 hover:bg-brand-600 px-6 py-3 font-semibold text-stone-900 shadow-md shadow-brand-500/25 transition"
          >
            <MessageCircle className="size-4" /> Cotizar
          </a>
          <p className="mt-3 text-center text-xs text-stone-400">Respuesta por WhatsApp</p>
        </div>
      </nav>
    </>
  );
}
