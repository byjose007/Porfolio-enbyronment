/**
 * Datos de contacto en un solo sitio. Cambia aquí y se actualiza toda la web.
 */
export const SITE: {
  name: string; domain: string; email: string; phoneDisplay: string; whatsapp: string;
  linkedin: string; github: string; cv: string; calUrl: string; timezone: string;
  showPendingInProduction: boolean;
} = {
  name: 'Byron Armijos',
  domain: 'enbyronment.dev',
  // Cuando tengas byron@enbyronment.dev activo, cámbialo aquí.
  email: 'byjose007@gmail.com',
  phoneDisplay: '+34 625 130 511',
  whatsapp: '34625130511',
  linkedin: 'https://www.linkedin.com/in/byron-armijos',
  github: 'https://github.com/byjose007',
  cv: 'CV_BYRON-ARMIJOS_FRONTEND_.pdf',
  // Pega aquí tu enlace de Cal.com (p. ej. 'https://cal.com/byron/30min').
  // Mientras esté vacío, los botones de agenda llevan a WhatsApp.
  calUrl: '',
  timezone: 'CET · UTC+1',
  // Los recuadros "PENDIENTE" se ven siempre en `ng serve`.
  // Ponlo a true solo si quieres verlos también en la web publicada.
  showPendingInProduction: false,
};

export function whatsappLink(text = ''): string {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
