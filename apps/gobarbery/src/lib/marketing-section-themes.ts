/** Temas visuales por sección del home — fondos distintos + navbar acoplado */

export type MarketingSectionId =
  | 'hero'
  | 'servicios'
  | 'experiencia'
  | 'profesionales'
  | 'testimonios';

export type MarketingSectionTheme = {
  id: MarketingSectionId;
  label: string;
  /** Clases Tailwind del fondo de la sección */
  sectionBg: string;
  nav: {
    relaxed: string;
    compact: string;
    mobileMenu: string;
  };
};

export const MARKETING_SECTION_THEMES: Record<MarketingSectionId, MarketingSectionTheme> = {
  hero: {
    id: 'hero',
    label: 'Inicio',
    sectionBg: 'bg-background',
    nav: {
      relaxed: 'border-transparent bg-black/70 backdrop-blur-md',
      compact: 'border-border/70 bg-black/95 backdrop-blur-xl shadow-sharp',
      mobileMenu: 'bg-black',
    },
  },
  servicios: {
    id: 'servicios',
    label: 'Servicios',
    sectionBg: 'bg-surface',
    nav: {
      relaxed: 'border-border/60 bg-[#080808]/90 backdrop-blur-md',
      compact: 'border-border bg-[#080808]/97 backdrop-blur-xl shadow-sharp',
      mobileMenu: 'bg-surface',
    },
  },
  experiencia: {
    id: 'experiencia',
    label: 'Experiencia',
    sectionBg: 'bg-graphite',
    nav: {
      relaxed: 'border-border/70 bg-[#141414]/90 backdrop-blur-md',
      compact: 'border-border bg-[#141414]/97 backdrop-blur-xl shadow-sharp',
      mobileMenu: 'bg-graphite',
    },
  },
  profesionales: {
    id: 'profesionales',
    label: 'Profesionales',
    sectionBg: 'bg-surface-raised',
    nav: {
      relaxed: 'border-border/60 bg-[#0c0c0c]/90 backdrop-blur-md',
      compact: 'border-border bg-[#0c0c0c]/97 backdrop-blur-xl shadow-sharp',
      mobileMenu: 'bg-surface-raised',
    },
  },
  testimonios: {
    id: 'testimonios',
    label: 'Testimonios',
    sectionBg: 'bg-[#101010]',
    nav: {
      relaxed: 'border-border/50 bg-[#101010]/90 backdrop-blur-md',
      compact: 'border-border bg-[#101010]/97 backdrop-blur-xl shadow-sharp',
      mobileMenu: 'bg-[#101010]',
    },
  },
};

export const MARKETING_SECTION_ORDER: MarketingSectionId[] = [
  'hero',
  'servicios',
  'experiencia',
  'profesionales',
  'testimonios',
];

export function resolveMarketingSectionTheme(id: MarketingSectionId): MarketingSectionTheme {
  return MARKETING_SECTION_THEMES[id];
}
