import { z } from 'zod';
import { getClientLoyaltyByPhone } from '@/server/services/loyalty.service';
import { protectedProcedure, publicProcedure, router } from '../trpc';

export const loyaltyRouter = router({
  byPhone: publicProcedure
    .input(z.object({ phone: z.string().min(8) }))
    .query(async ({ input }) => getClientLoyaltyByPhone(input.phone)),
});
