import { z } from 'zod';
import {
  acceptWaitlistOffer,
  expirePendingOffers,
  joinWaitlist,
  listWaitlistAdmin,
} from '@/server/services/waitlist.service';
import { protectedProcedure, publicProcedure, router } from '../trpc';

export const waitlistRouter = router({
  join: publicProcedure
    .input(
      z.object({
        clientName: z.string().min(2),
        clientPhone: z.string().min(8),
        barberId: z.string().uuid(),
        serviceId: z.string().uuid(),
        preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      }),
    )
    .mutation(async ({ input }) => joinWaitlist(input)),

  acceptOffer: publicProcedure
    .input(
      z.object({
        offerId: z.string().uuid(),
        clientPhone: z.string().min(8),
      }),
    )
    .mutation(async ({ input }) => acceptWaitlistOffer(input.offerId, input.clientPhone)),

  adminList: protectedProcedure
    .input(z.object({ limit: z.number().int().min(1).max(100).default(50) }).optional())
    .query(async ({ input }) => listWaitlistAdmin(input?.limit ?? 50)),

  processExpired: protectedProcedure.mutation(async () => expirePendingOffers()),
});
