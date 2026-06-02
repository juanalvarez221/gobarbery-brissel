import { publicProcedure, router } from '../trpc';
import { getMetalPrice, SUPPORTED_METALS } from '@/server/services/metals.service';

export const metalsRouter = router({
  ticker: publicProcedure.query(async () => {
    const symbols = Object.keys(SUPPORTED_METALS) as Array<keyof typeof SUPPORTED_METALS>;
    const prices = await Promise.all(
      symbols.map(async (symbol) => {
        const price = await getMetalPrice(symbol);
        return {
          symbol,
          name: SUPPORTED_METALS[symbol].name,
          priceUSDPerTroyOz: price.priceUSDPerTroyOz,
          source: price.source,
        };
      }),
    );
    return prices;
  }),
});
