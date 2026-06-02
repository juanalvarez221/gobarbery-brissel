import { calculateQuotation, type QuoteInput } from '@/lib/quoter-formula';
import { getExchangeRateCOP, getMetalPrice } from './metals.service';

const METAL_TO_SYMBOL: Record<string, keyof typeof import('./metals.service').SUPPORTED_METALS> = {
  gold_24k: 'XAU',
  gold_22k: 'XAU',
  gold_18k: 'XAU',
  gold_14k: 'XAU',
  gold_10k: 'XAU',
  silver_999: 'XAG',
  silver_925: 'XAG',
  silver_800: 'XAG',
  platinum_950: 'XPT',
  platinum_900: 'XPT',
  palladium: 'XPD',
};

export async function createQuotationEstimate(
  input: Omit<QuoteInput, 'priceUSDPerTroyOz' | 'exchangeRateCOP'>,
) {
  const symbol = METAL_TO_SYMBOL[input.metalType] ?? 'XAU';
  const [metal, exchangeRateCOP] = await Promise.all([
    getMetalPrice(symbol),
    getExchangeRateCOP(),
  ]);

  const result = calculateQuotation({
    ...input,
    priceUSDPerTroyOz: metal.priceUSDPerTroyOz,
    exchangeRateCOP,
  });

  return {
    ...result,
    metalSource: metal.source,
    fetchedAt: metal.fetchedAt,
    exchangeRateCOP,
  };
}
