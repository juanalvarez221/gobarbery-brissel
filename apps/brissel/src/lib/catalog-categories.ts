export const CATALOG_CATEGORIES = [
  {
    id: 'cadenas',
    label: 'Cadenas',
    description: 'Eslabones, tejidos y largos a tu medida.',
    image: '/products/cadena-rolo-dije-caballo.jpg',
  },
  {
    id: 'dijes',
    label: 'Dijes',
    description: 'Herrajes y símbolos para personalizar.',
    image: '/products/dije-herradura-caballo.jpg',
  },
  {
    id: 'pulseras',
    label: 'Pulseras',
    description: 'Tejidos, balines y herrajes en oro.',
    image: '/products/pulsera-herraje-caballo.jpg',
  },
  {
    id: 'anillos',
    label: 'Anillos',
    description: 'Sellos, piedras y diseños en oro.',
    image: '/products/anillo-sello-leon.jpg',
  },
  {
    id: 'aretas',
    label: 'Aretas',
    description: 'Aros, colgantes y líneas en oro.',
    image: '/products/aretas-perla-lagrima.jpg',
  },
  {
    id: 'topos',
    label: 'Topos',
    description: 'Piezas discretas para el día a día.',
    image: '/products/topos-brillante-garra.jpg',
  },
  {
    id: 'fabricantes',
    label: 'Fabricantes',
    description: 'Diseña tu joya: metal, tejido y detalles.',
    image: '/fabricantes/tejidos/macrame.jpg',
    featured: true,
  },
] as const;

export type CatalogCategoryId = (typeof CATALOG_CATEGORIES)[number]['id'];

/** Categorías de producto en inventario (excluye el flujo Fabricantes). */
export const PRODUCT_CATEGORY_IDS = [
  'cadenas',
  'dijes',
  'pulseras',
  'anillos',
  'aretas',
  'topos',
] as const;

export type ProductCategoryId = (typeof PRODUCT_CATEGORY_IDS)[number];

export function isProductCategoryId(value: string): value is ProductCategoryId {
  return (PRODUCT_CATEGORY_IDS as readonly string[]).includes(value);
}

export function isCatalogCategoryId(value: string): value is CatalogCategoryId {
  return CATALOG_CATEGORIES.some((c) => c.id === value);
}

export function getCatalogCategory(id: string) {
  return CATALOG_CATEGORIES.find((c) => c.id === id);
}
