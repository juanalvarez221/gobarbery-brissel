/** Catálogo oficial del negocio — fuente única para seed y sincronización */
export type BusinessService = {
  name: string;
  description?: string;
  durationMinutes: number;
  pricePesos: number;
  category: string;
  isPopular?: boolean;
};

export const BUSINESS_SERVICES: BusinessService[] = [
  {
    name: 'corte',
    description: 'Corte a medida con asesoría.',
    durationMinutes: 30,
    pricePesos: 24_000,
    category: 'Corte',
  },
  {
    name: 'corte y barba',
    description: 'Corte y barba en una sola cita.',
    durationMinutes: 30,
    pricePesos: 32_000,
    category: 'Combo',
  },
  {
    name: 'corte, barba, exfoliación y mascarilla',
    description: 'Incluye cerveza y depilación nasal.',
    durationMinutes: 60,
    pricePesos: 65_000,
    category: 'Combo',
  },
  {
    name: 'barba',
    description: 'Perfilado y acabado limpio.',
    durationMinutes: 15,
    pricePesos: 15_000,
    category: 'Barba',
    isPopular: true,
  },
  {
    name: 'corte, exfoliación y mascarilla',
    description: 'Incluye cerveza y depilación nasal.',
    durationMinutes: 60,
    pricePesos: 55_000,
    category: 'Combo',
  },
  {
    name: 'depilación cera nasal',
    description: 'Depilación nasal con cera.',
    durationMinutes: 10,
    pricePesos: 15_000,
    category: 'Depilación',
  },
  {
    name: 'depilación cejas',
    description: 'Definición de cejas.',
    durationMinutes: 10,
    pricePesos: 8_000,
    category: 'Depilación',
  },
  {
    name: 'exfoliación y mascarilla',
    description: 'Exfoliación facial y mascarilla.',
    durationMinutes: 30,
    pricePesos: 35_000,
    category: 'Tratamiento',
  },
];

export function pesosToCents(pesos: number) {
  return Math.round(pesos * 100);
}
