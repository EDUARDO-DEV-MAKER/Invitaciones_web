// Número de WhatsApp al que llegan las cotizaciones.
// Escríbelo con código de país y sin espacios ni signos, por ejemplo '5215512345678'.
// Mientras esté vacío, WhatsApp pide al usuario elegir a quién enviar el mensaje.
export const WHATSAPP_NUMERO = '';

// Construye el enlace de WhatsApp con un mensaje ya escrito.
export function linkWhatsApp(texto = '') {
  const base = WHATSAPP_NUMERO ? `https://wa.me/${WHATSAPP_NUMERO}` : 'https://wa.me/';
  return texto ? `${base}?text=${encodeURIComponent(texto)}` : base;
}
