import { z } from 'zod';
import { publicProcedure, router } from '../trpc';
import { createQuotationEstimate } from '@/server/services/quoter.service';

const estimateInput = z.object({
  metalType: z.string(),
  weightGrams: z.number().positive(),
  condition: z.enum(['excellent', 'good', 'fair', 'poor']),
});

export const quoterRouter = router({
  preview: publicProcedure.input(estimateInput).query(async ({ input }) => {
    return createQuotationEstimate(input);
  }),

  estimate: publicProcedure.input(estimateInput).mutation(async ({ input }) => {
    return createQuotationEstimate(input);
  }),
});
