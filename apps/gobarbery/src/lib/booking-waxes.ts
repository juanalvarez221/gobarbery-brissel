import { pesosToCents } from '@/lib/services-catalog';

export type CatalogWax = {
  id: string;
  name: string;
  subtitle: string;
  pricePesos: number;
  priceCents: number;
  imageUrl: string;
  badge?: string;
};

/** Ceras / pomadas de barbería (precios de referencia de mercado) */
export const BOOKING_WAXES: CatalogWax[] = [
  {
    id: 'wax-suavecito',
    name: 'Suavecito',
    subtitle: 'Pomada water soluble · 113 g',
    pricePesos: 65_000,
    priceCents: pesosToCents(65_000),
    imageUrl: '/products/waxes/suavecito.png',
    badge: 'Clásica',
  },
  {
    id: 'wax-uppercut',
    name: 'Uppercut Deluxe',
    subtitle: 'Pomade firm hold · 100 g',
    pricePesos: 78_000,
    priceCents: pesosToCents(78_000),
    imageUrl: '/products/waxes/uppercut.png',
    badge: 'Barbería',
  },
  {
    id: 'wax-layrite',
    name: 'Layrite Original',
    subtitle: 'Medium hold · water soluble · 120 g',
    pricePesos: 72_000,
    priceCents: pesosToCents(72_000),
    imageUrl: '/products/waxes/layrite.png',
  },
  {
    id: 'wax-reuzel',
    name: 'Reuzel Fibre',
    subtitle: 'Fibre pomade · Holland · 113 g',
    pricePesos: 75_000,
    priceCents: pesosToCents(75_000),
    imageUrl: '/products/waxes/reuzel.jpg',
  },
];
