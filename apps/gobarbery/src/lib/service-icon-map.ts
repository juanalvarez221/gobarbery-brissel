export type ServiceIconType =
  | 'beard'
  | 'haircut'
  | 'cut-beard'
  | 'cut-facial'
  | 'ritual'
  | 'eyebrows'
  | 'nose'
  | 'facial';

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/** Resuelve icono por nombre o categoría del servicio */
export function resolveServiceIconType(name: string, category?: string | null): ServiceIconType {
  const n = normalize(name);
  const c = normalize(category ?? '');

  if (n.includes('exfoli') && n.includes('barba') && n.includes('corte')) return 'ritual';
  if (n.includes('exfoli') && n.includes('corte')) return 'cut-facial';
  if (n.includes('corte') && n.includes('barba')) return 'cut-beard';
  if (n.includes('ceja')) return 'eyebrows';
  if (n.includes('nasal') || n.includes('nariz')) return 'nose';
  if (n.includes('exfoli') || n.includes('mascarilla')) return 'facial';
  if (n === 'barba' || (n.includes('barba') && !n.includes('corte'))) return 'beard';
  if (n.includes('corte') || c === 'corte') return 'haircut';

  if (c.includes('combo')) return 'cut-beard';
  if (c.includes('barba')) return 'beard';
  if (c.includes('depilacion')) return 'eyebrows';
  if (c.includes('tratamiento')) return 'facial';

  return 'haircut';
}
