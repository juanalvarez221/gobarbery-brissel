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
    name: 'barba',
    description: 'Perfilado profesional que realza tu imagen con acabado limpio y personalizado.',
    durationMinutes: 15,
    pricePesos: 15_000,
    category: 'Barba',
    isPopular: true,
  },
  {
    name: 'corte',
    description: 'Corte a tu medida con asesoría para un look que eleva tu presencia diaria.',
    durationMinutes: 30,
    pricePesos: 22_000,
    category: 'Corte',
    isPopular: true,
  },
  {
    name: 'corte, barba, exfoliación y mascarilla',
    description:
      'Ritual completo: corte, barba, exfoliación y mascarilla. Experiencia premium con detalle en cada paso.',
    durationMinutes: 60,
    pricePesos: 65_000,
    category: 'Combo',
    isPopular: true,
  },
  {
    name: 'corte, exfoliación y mascarilla',
    description:
      'Corte, exfoliación y mascarilla para renovar tu estilo y cuidar tu piel en una sola visita.',
    durationMinutes: 60,
    pricePesos: 55_000,
    category: 'Combo',
  },
  {
    name: 'corte y barba',
    description: 'Combo esencial para lucir impecable con atención profesional en rostro y cabello.',
    durationMinutes: 30,
    pricePesos: 28_000,
    category: 'Combo',
  },
  {
    name: 'depilación cejas',
    description: 'Definición precisa que enmarca tu mirada y complementa tu estilo personal.',
    durationMinutes: 10,
    pricePesos: 8_000,
    category: 'Depilación',
  },
  {
    name: 'depilación cera nasal',
    description: 'Acabado higiénico y discreto para un look más pulido y cuidado.',
    durationMinutes: 10,
    pricePesos: 15_000,
    category: 'Depilación',
  },
  {
    name: 'exfoliación y mascarilla',
    description: 'Tratamiento facial que refresca la piel y suma bienestar a tu rutina de cuidado.',
    durationMinutes: 30,
    pricePesos: 35_000,
    category: 'Tratamiento',
  },
];

export function pesosToCents(pesos: number) {
  return Math.round(pesos * 100);
}
