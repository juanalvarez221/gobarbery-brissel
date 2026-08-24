import { pesosToCents } from '@/lib/services-catalog';

export type CatalogDrink = {
  id: string;
  name: string;
  subtitle: string;
  pricePesos: number;
  priceCents: number;
  kind: 'beer' | 'water';
  imageUrl: string;
  badge?: string;
};

/** Bebidas colombianas para nevera de la cita (precios de referencia de mercado) */
export const BOOKING_DRINKS: CatalogDrink[] = [
  {
    id: 'drink-pilsen',
    name: 'Pilsen',
    subtitle: 'Cerveza lager · 330 ml',
    pricePesos: 3_500,
    priceCents: pesosToCents(3_500),
    kind: 'beer',
    imageUrl: '/products/drinks/pilsen.png',
    badge: 'Clásica',
  },
  {
    id: 'drink-aguila',
    name: 'Águila',
    subtitle: 'Cerveza original · 330 ml',
    pricePesos: 3_600,
    priceCents: pesosToCents(3_600),
    kind: 'beer',
    imageUrl: '/products/drinks/aguila.png',
    badge: 'Favorita',
  },
  {
    id: 'drink-aguila-light',
    name: 'Águila Light',
    subtitle: 'Cerveza ligera · 330 ml',
    pricePesos: 3_800,
    priceCents: pesosToCents(3_800),
    kind: 'beer',
    imageUrl: '/products/drinks/aguila-light.png',
  },
  {
    id: 'drink-poker',
    name: 'Poker',
    subtitle: 'Cerveza lager · 330 ml',
    pricePesos: 3_600,
    priceCents: pesosToCents(3_600),
    kind: 'beer',
    imageUrl: '/products/drinks/poker.png',
  },
  {
    id: 'drink-cristal',
    name: 'Agua Cristal',
    subtitle: 'Botella · 600 ml',
    pricePesos: 2_500,
    priceCents: pesosToCents(2_500),
    kind: 'water',
    imageUrl: '/products/drinks/cristal.png',
    badge: 'Sin alcohol',
  },
];

export function isUuid(value?: string | null): value is string {
  return !!value && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
