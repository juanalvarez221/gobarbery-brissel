import { getCached, setCached } from '@/lib/metals-cache';
import { troyOzToGrams } from '@repo/utils';

export const SUPPORTED_METALS = {
  XAU: { name: 'Oro', symbol: 'XAU' },
  XAG: { name: 'Plata', symbol: 'XAG' },
  XPT: { name: 'Platino', symbol: 'XPT' },
  XPD: { name: 'Paladio', symbol: 'XPD' },
} as const;

type MetalPrice = {
  symbol: string;
  priceUSDPerTroyOz: number;
  priceUSDPerGram: number;
  source: string;
  fetchedAt: Date;
};

async function fetchFromGoldApi(symbol: string): Promise<MetalPrice | null> {
  const key = process.env.GOLDAPI_KEY;
  if (!key) return null;

  const res = await fetch(`https://www.goldapi.io/api/${symbol}/USD`, {
    headers: { 'x-access-token': key },
    next: { revalidate: 900 },
  });

  if (!res.ok) return null;
  const data = (await res.json()) as { price: number };
  const priceUSDPerTroyOz = data.price;

  return {
    symbol,
    priceUSDPerTroyOz,
    priceUSDPerGram: troyOzToGrams(priceUSDPerTroyOz),
    source: 'goldapi',
    fetchedAt: new Date(),
  };
}

export async function getMetalPrice(symbol: keyof typeof SUPPORTED_METALS): Promise<MetalPrice> {
  const cacheKey = `metal:${symbol}`;
  const cached = getCached<MetalPrice>(cacheKey);
  if (cached) return cached;

  const fromApi = await fetchFromGoldApi(symbol);
  if (fromApi) {
    setCached(cacheKey, fromApi);
    return fromApi;
  }

  // Fallback de desarrollo
  const fallback: MetalPrice = {
    symbol,
    priceUSDPerTroyOz: symbol === 'XAU' ? 2350 : symbol === 'XAG' ? 28 : 1000,
    priceUSDPerGram: troyOzToGrams(symbol === 'XAU' ? 2350 : 28),
    source: 'fallback',
    fetchedAt: new Date(),
  };
  setCached(cacheKey, fallback);
  return fallback;
}

export async function getExchangeRateCOP(): Promise<number> {
  const cacheKey = 'fx:USD-COP';
  const cached = getCached<number>(cacheKey);
  if (cached) return cached;

  const key = process.env.EXCHANGERATE_API_KEY;
  if (key) {
    const res = await fetch(
      `https://v6.exchangerate-api.com/v6/${key}/pair/USD/COP`,
    );
    if (res.ok) {
      const data = (await res.json()) as { conversion_rate: number };
      setCached(cacheKey, data.conversion_rate);
      return data.conversion_rate;
    }
  }

  const fallback = 4200;
  setCached(cacheKey, fallback);
  return fallback;
}
