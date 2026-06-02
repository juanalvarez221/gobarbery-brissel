import { NextResponse } from 'next/server';
import { getMetalPrice, SUPPORTED_METALS } from '@/server/services/metals.service';

export async function GET() {
  const symbols = Object.keys(SUPPORTED_METALS) as Array<keyof typeof SUPPORTED_METALS>;
  const prices = await Promise.all(
    symbols.map(async (symbol) => {
      const p = await getMetalPrice(symbol);
      return p;
    }),
  );

  return NextResponse.json(prices, {
    headers: {
      'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=60',
    },
  });
}
