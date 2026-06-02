import { troyOzToGrams } from '@repo/utils';

export const METAL_PURITY: Record<string, number> = {
  gold_24k: 1,
  gold_22k: 0.916,
  gold_18k: 0.75,
  gold_14k: 0.585,
  gold_10k: 0.417,
  silver_999: 0.999,
  silver_925: 0.925,
  silver_800: 0.8,
  platinum_950: 0.95,
  platinum_900: 0.9,
  palladium: 0.95,
};

export const CONDITION_FACTOR: Record<string, number> = {
  excellent: 1,
  good: 0.9,
  fair: 0.75,
  poor: 0.6,
};

export type QuoteInput = {
  metalType: string;
  weightGrams: number;
  condition: keyof typeof CONDITION_FACTOR;
  priceUSDPerTroyOz: number;
  exchangeRateCOP: number;
  purchaseFactor?: number;
};

export type QuoteResult = {
  metalValueCOP: number;
  adjustedValueCOP: number;
  brisselOfferCOP: number;
  breakdown: {
    pricePerGramUSD: number;
    pricePerGramCOP: number;
    purity: number;
    conditionFactor: number;
    purchaseFactor: number;
  };
};

export function calculateQuotation(input: QuoteInput): QuoteResult {
  const purity = METAL_PURITY[input.metalType] ?? 0.75;
  const conditionFactor = CONDITION_FACTOR[input.condition] ?? 0.9;
  const purchaseFactor = input.purchaseFactor ?? Number(process.env.BRISSEL_PURCHASE_FACTOR ?? 0.75);

  const pricePerGramUSD = troyOzToGrams(input.priceUSDPerTroyOz);
  const pricePerGramCOP = pricePerGramUSD * input.exchangeRateCOP;

  const metalValueCOP = input.weightGrams * purity * pricePerGramCOP;
  const adjustedValueCOP = metalValueCOP * conditionFactor;
  const brisselOfferCOP = Math.round(adjustedValueCOP * purchaseFactor);

  return {
    metalValueCOP: Math.round(metalValueCOP),
    adjustedValueCOP: Math.round(adjustedValueCOP),
    brisselOfferCOP,
    breakdown: {
      pricePerGramUSD,
      pricePerGramCOP,
      purity,
      conditionFactor,
      purchaseFactor,
    },
  };
}
