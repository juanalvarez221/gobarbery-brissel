export const QUOTER_STEPS = [
  { id: 'metal', label: 'Metal y peso', short: 'Metal' },
  { id: 'piece', label: 'Tu pieza', short: 'Pieza' },
  { id: 'review', label: 'Confirmar', short: 'Confirmar' },
] as const;

export type QuoterStepId = (typeof QUOTER_STEPS)[number]['id'];

export const GOLD_KARATS = [
  { value: 'gold_24k', label: '24k', purity: '999', hint: 'Oro puro' },
  { value: 'gold_22k', label: '22k', purity: '916', hint: 'Alta ley' },
  { value: 'gold_18k', label: '18k', purity: '750', hint: 'Joyería fina' },
  { value: 'gold_14k', label: '14k', purity: '585', hint: 'Uso diario' },
  { value: 'gold_10k', label: '10k', purity: '417', hint: 'Piezas antiguas' },
] as const;

export type GoldKaratValue = (typeof GOLD_KARATS)[number]['value'];

export const CONDITION_OPTIONS = [
  {
    value: 'excellent' as const,
    label: 'Excelente',
    hint: 'Sin desgaste visible, brillo uniforme.',
  },
  {
    value: 'good' as const,
    label: 'Buena',
    hint: 'Uso normal, rayones leves.',
  },
  {
    value: 'fair' as const,
    label: 'Regular',
    hint: 'Marcas de uso, posible reparación.',
  },
  {
    value: 'poor' as const,
    label: 'Deteriorada',
    hint: 'Golpes, piezas flojas o falta de piezas.',
  },
];

export type QuoterCondition = (typeof CONDITION_OPTIONS)[number]['value'];

export const MAX_QUOTER_PHOTOS = 4;
export const MAX_PHOTO_BYTES = 2 * 1024 * 1024;
