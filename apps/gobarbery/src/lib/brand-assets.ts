/**
 * Logo oficial GoBarbery — monograma lineal sobre fondo transparente.
 * Sin marco ni bloque negro artificial.
 */
export const GOBARBERY_LOGO = '/branding/logo-gobarbery.png' as const;
export const GOBARBERY_LOGO_ON_LIGHT = '/branding/logo-gobarbery-on-light.png' as const;

/** layoutId compartido hero ↔ navbar (morph del mark al hacer scroll) */
export const GOBARBERY_BRAND_LAYOUT_ID = 'gobarbery-brand-mark' as const;

export const GOBARBERY_LOGO_MARKS = {
  hero: '/branding/logo-mark-hero.png',
  silver: '/branding/logo-mark-silver.png',
  black: '/branding/logo-mark-black.png',
  full: '/branding/logo-full.png',
} as const;
