import { z } from 'zod';
import { publicProcedure, router } from '../trpc';
import { createQuotationEstimate } from '@/server/services/quoter.service';
import { getExchangeRateCOP, getMetalPrice } from '@/server/services/metals.service';
import { troyOzToGrams } from '@repo/utils';

const estimateInput = z.object({
  metalType: z.string(),
  weightGrams: z.number().positive(),
  condition: z.enum(['excellent', 'good', 'fair', 'poor']),
  notes: z.string().max(500).optional(),
  photoCount: z.number().int().min(0).max(4).optional(),
});

export const quoterRouter = router({
  marketRates: publicProcedure.query(async () => {
    const [metal, exchangeRateCOP] = await Promise.all([
      getMetalPrice('XAU'),
      getExchangeRateCOP(),
    ]);

    const pricePerGramUSD = troyOzToGrams(metal.priceUSDPerTroyOz);
    const pricePerGramCOP = pricePerGramUSD * exchangeRateCOP;

    return {
      goldUsdPerOz: metal.priceUSDPerTroyOz,
      goldCopPerGram: pricePerGramCOP,
      exchangeRateCOP,
      source: metal.source,
      fetchedAt: metal.fetchedAt,
    };
  }),

  preview: publicProcedure.input(estimateInput).query(async ({ input }) => {
    return createQuotationEstimate(input);
  }),

  estimate: publicProcedure.input(estimateInput).mutation(async ({ input }) => {
    return createQuotationEstimate(input);
  }),
});
