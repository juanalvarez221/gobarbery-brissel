import { describe, expect, it } from 'vitest';
import { calculateQuotation } from './quoter-formula';

describe('calculateQuotation', () => {
  it('calcula oferta Brissel con pureza y condición', () => {
    const result = calculateQuotation({
      metalType: 'gold_18k',
      weightGrams: 10,
      condition: 'good',
      priceUSDPerTroyOz: 2350,
      exchangeRateCOP: 4200,
      purchaseFactor: 0.75,
    });

    expect(result.brisselOfferCOP).toBeGreaterThan(0);
    expect(result.breakdown.purity).toBe(0.75);
    expect(result.breakdown.conditionFactor).toBe(0.9);
  });
});
