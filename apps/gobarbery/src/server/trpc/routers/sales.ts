import { z } from 'zod';
import {
  getActiveStyleOfWeek,
  getCrossSellOffer,
  listDrinkProducts,
  setStyleOfWeek,
} from '@/server/services/sales.service';
import { protectedProcedure, publicProcedure, router } from '../trpc';

export const salesRouter = router({
  styleOfWeek: publicProcedure.query(async () => getActiveStyleOfWeek()),

  crossSellOffer: publicProcedure
    .input(z.object({ serviceId: z.string().uuid() }))
    .query(async ({ input }) => getCrossSellOffer(input.serviceId)),

  drinks: publicProcedure.query(async () => listDrinkProducts()),

  setStyleOfWeek: protectedProcedure
    .input(
      z.object({
        serviceId: z.string().uuid(),
        title: z.string().min(3),
        subtitle: z.string().optional(),
      }),
    )
    .mutation(async ({ input }) => setStyleOfWeek(input)),
});
