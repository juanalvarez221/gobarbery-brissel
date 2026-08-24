import type { ServiceGlyphName } from '@/lib/service-icons';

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

/**
 * Resuelve icono por el nombre real del servicio (prioridad) o categoría.
 * Orden: combos más específicos primero.
 */
export function resolveServiceIconType(name: string, category?: string | null): ServiceIconType {
  const n = normalize(name);
  const c = normalize(category ?? '');

  // Combos del catálogo oficial
  if (n.includes('exfoli') && n.includes('barba') && n.includes('corte')) return 'ritual';
  if (n.includes('exfoli') && n.includes('corte') && !n.includes('barba')) return 'cut-facial';
  if (n.includes('corte') && n.includes('barba') && !n.includes('exfoli')) return 'cut-beard';

  // Unitarios
  if (n.includes('ceja')) return 'eyebrows';
  if (n.includes('nasal') || n.includes('nariz')) return 'nose';
  if (n.includes('exfoli') || n.includes('mascarilla')) return 'facial';
  if (n === 'barba' || (n.includes('barba') && !n.includes('corte'))) return 'beard';
  if (n === 'corte' || (n.includes('corte') && !n.includes('barba') && !n.includes('exfoli'))) {
    return 'haircut';
  }

  // Categoría (fallback)
  if (c.includes('combo')) return 'cut-beard';
  if (c.includes('barba')) return 'beard';
  if (c.includes('depilacion') && c.includes('ceja')) return 'eyebrows';
  if (c.includes('depilacion')) return 'nose';
  if (c.includes('tratamiento')) return 'facial';
  if (c.includes('corte')) return 'haircut';

  return 'haircut';
}

/** Servicio → glifo de barbería (lectura inmediata del servicio) */
export const SERVICE_ICON_GLYPH: Record<ServiceIconType, ServiceGlyphName> = {
  beard: 'beard', // barba
  haircut: 'scissors', // corte
  'cut-beard': 'cut-beard', // corte y barba
  'cut-facial': 'cut-facial', // corte + exfoliación y mascarilla
  ritual: 'full-ritual', // corte, barba, exfoliación y mascarilla
  eyebrows: 'tweezers', // depilación cejas
  nose: 'nasal-wax', // depilación cera nasal
  facial: 'facial-mask', // exfoliación y mascarilla
};

/** Etiqueta accesible del icono (decorativo en UI, útil en tests/docs) */
export const SERVICE_ICON_LABEL: Record<ServiceIconType, string> = {
  beard: 'Barba',
  haircut: 'Corte',
  'cut-beard': 'Corte y barba',
  'cut-facial': 'Corte con facial',
  ritual: 'Ritual completo',
  eyebrows: 'Cejas',
  nose: 'Depilación nasal',
  facial: 'Exfoliación y mascarilla',
};
