import { FALLBACK_PRODUCTS } from '@/lib/products-catalog';

export const METAL_FILTERS = [
  { id: 'all', label: 'Todos' },
  { id: 'gold_18k', label: 'Oro 18k' },
  { id: 'gold_14k', label: 'Oro 14k' },
  { id: 'gold_10k', label: 'Oro 10k' },
  { id: 'silver_925', label: 'Plata 925' },
] as const;

export const PRICE_FILTERS = [
  { id: 'all', label: 'Cualquier precio' },
  { id: 'lt_500', label: 'Hasta $500.000' },
  { id: '500_1500', label: '$500.000 – $1.500.000' },
  { id: '1500_3000', label: '$1.500.000 – $3.000.000' },
  { id: 'gt_3000', label: 'Más de $3.000.000' },
  { id: 'consultar', label: 'Consultar' },
] as const;

export type CatalogFilterState = {
  metal: string;
  tejido: string;
  estilo: string;
  cierre: string;
  acabado: string;
  precio: string;
};

export const EMPTY_FILTERS: CatalogFilterState = {
  metal: 'all',
  tejido: 'all',
  estilo: 'all',
  cierre: 'all',
  acabado: 'all',
  precio: 'all',
};

export function getProductExtras(slug: string) {
  return FALLBACK_PRODUCTS.find((p) => p.slug === slug);
}

export function collectFilterOptions(slugs: string[]) {
  const tejidos = new Set<string>();
  const estilos = new Set<string>();
  const cierres = new Set<string>();
  const acabados = new Set<string>();

  for (const slug of slugs) {
    const extras = getProductExtras(slug);
    if (!extras) continue;
    tejidos.add(extras.specs.tejido);
    estilos.add(extras.specs.estilo);
    cierres.add(extras.specs.cierre);
    acabados.add(extras.specs.acabado);
  }

  return {
    tejidos: ['all', ...Array.from(tejidos).sort()],
    estilos: ['all', ...Array.from(estilos).sort()],
    cierres: ['all', ...Array.from(cierres).sort()],
    acabados: ['all', ...Array.from(acabados).sort()],
  };
}

function matchesPrice(priceInCents: number, band: string) {
  if (band === 'all') return true;
  if (band === 'consultar') return priceInCents <= 0;
  const pesos = priceInCents / 100;
  if (band === 'lt_500') return pesos > 0 && pesos <= 500_000;
  if (band === '500_1500') return pesos > 500_000 && pesos <= 1_500_000;
  if (band === '1500_3000') return pesos > 1_500_000 && pesos <= 3_000_000;
  if (band === 'gt_3000') return pesos > 3_000_000;
  return true;
}

export function productMatchesFilters(
  product: {
    slug: string;
    price: number;
    metalType?: string | null;
  },
  filters: CatalogFilterState,
) {
  if (filters.metal !== 'all' && product.metalType !== filters.metal) return false;
  if (!matchesPrice(product.price, filters.precio)) return false;

  const extras = getProductExtras(product.slug);
  if (!extras) {
    return filters.tejido === 'all' && filters.estilo === 'all' && filters.cierre === 'all' && filters.acabado === 'all';
  }

  if (filters.tejido !== 'all' && extras.specs.tejido !== filters.tejido) return false;
  if (filters.estilo !== 'all' && extras.specs.estilo !== filters.estilo) return false;
  if (filters.cierre !== 'all' && extras.specs.cierre !== filters.cierre) return false;
  if (filters.acabado !== 'all' && extras.specs.acabado !== filters.acabado) return false;
  return true;
}

export function countActiveFilters(filters: CatalogFilterState) {
  return (Object.values(filters) as string[]).filter((v) => v !== 'all').length;
}
