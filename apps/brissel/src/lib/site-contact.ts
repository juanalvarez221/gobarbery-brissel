/**
 * Datos de contacto / visita de Brissel Joyería.
 * Completa estos valores (o las env `NEXT_PUBLIC_BRISSEL_*`) con la información real de la tienda.
 * No inventar teléfono, redes ni dirección.
 */

function env(name: string, fallback = '') {
  const value = process.env[name];
  return typeof value === 'string' && value.trim() ? value.trim() : fallback;
}

export const SITE_CONTACT = {
  /** Solo dígitos con código país, ej. 573001112233 */
  whatsapp: env('NEXT_PUBLIC_BRISSEL_WHATSAPP'),
  /** Etiqueta visible del WhatsApp, ej. +57 300 111 2233 */
  whatsappLabel: env('NEXT_PUBLIC_BRISSEL_WHATSAPP_LABEL'),

  instagramUrl: env('NEXT_PUBLIC_BRISSEL_INSTAGRAM_URL'),
  instagramHandle: env('NEXT_PUBLIC_BRISSEL_INSTAGRAM_HANDLE'),

  facebookUrl: env('NEXT_PUBLIC_BRISSEL_FACEBOOK_URL'),
  facebookLabel: env('NEXT_PUBLIC_BRISSEL_FACEBOOK_LABEL'),

  tiktokUrl: env('NEXT_PUBLIC_BRISSEL_TIKTOK_URL'),
  tiktokHandle: env('NEXT_PUBLIC_BRISSEL_TIKTOK_HANDLE'),

  addressLine1: env('NEXT_PUBLIC_BRISSEL_ADDRESS_LINE1'),
  addressLine2: env('NEXT_PUBLIC_BRISSEL_ADDRESS_LINE2'),
  city: env('NEXT_PUBLIC_BRISSEL_CITY'),
  region: env('NEXT_PUBLIC_BRISSEL_REGION'),
  /** Texto libre de referencia (barrio, local, piso) */
  addressNote: env('NEXT_PUBLIC_BRISSEL_ADDRESS_NOTE'),

  /** Link “Cómo llegar” (Google Maps / Waze / Apple Maps) */
  directionsUrl: env('NEXT_PUBLIC_BRISSEL_DIRECTIONS_URL'),
  /** Embed opcional de Google Maps (iframe src) */
  mapsEmbedUrl: env('NEXT_PUBLIC_BRISSEL_MAPS_EMBED_URL'),

  /** Ej. "Lun–Sáb 10:00–19:00" */
  hours: env('NEXT_PUBLIC_BRISSEL_HOURS'),
} as const;

export type SiteContact = typeof SITE_CONTACT;

export function hasWhatsApp() {
  return SITE_CONTACT.whatsapp.replace(/\D/g, '').length >= 8;
}

export function whatsappHref(message?: string) {
  const digits = SITE_CONTACT.whatsapp.replace(/\D/g, '');
  if (digits.length < 8) return null;
  const base = `https://wa.me/${digits}`;
  if (!message?.trim()) return base;
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}

export function formattedAddress() {
  return [SITE_CONTACT.addressLine1, SITE_CONTACT.addressLine2, SITE_CONTACT.city, SITE_CONTACT.region]
    .map((part) => part.trim())
    .filter(Boolean)
    .join(', ');
}

export function hasLocation() {
  return Boolean(SITE_CONTACT.addressLine1 || SITE_CONTACT.city || SITE_CONTACT.directionsUrl);
}

export function hasSocials() {
  return Boolean(
    SITE_CONTACT.instagramUrl || SITE_CONTACT.facebookUrl || SITE_CONTACT.tiktokUrl,
  );
}

export function directionsHref() {
  if (SITE_CONTACT.directionsUrl) return SITE_CONTACT.directionsUrl;
  const query = formattedAddress();
  if (!query) return null;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
