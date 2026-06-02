import { z } from 'zod';
import { eq } from 'drizzle-orm';
import {
  getClientPreferencesByPhone,
  listLowSatisfactionAlerts,
  submitSatisfactionSurvey,
  updateClientPreferences,
} from '@/server/services/experience.service';
import { getDb } from '@/server/db';
import { clients } from '@/server/db/schema';
import { TRPCError } from '@trpc/server';
import { publicProcedure, protectedProcedure, router } from '../trpc';

export const experienceRouter = router({
  preferencesByPhone: publicProcedure
    .input(z.object({ phone: z.string().min(8) }))
    .query(async ({ input }) => getClientPreferencesByPhone(input.phone)),

  updatePreferences: publicProcedure
    .input(
      z.object({
        phone: z.string().min(8),
        preferredMusic: z.string().max(80).optional(),
        preferredFootballTeam: z.string().max(80).optional(),
        preferredTv: z.string().max(80).optional(),
      }),
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const client = await db.query.clients.findFirst({
        where: eq(clients.phone, input.phone),
      });
      if (!client) throw new TRPCError({ code: 'NOT_FOUND', message: 'Cliente no encontrado' });
      return updateClientPreferences(client.id, {
        preferredMusic: input.preferredMusic,
        preferredFootballTeam: input.preferredFootballTeam,
        preferredTv: input.preferredTv,
      });
    }),

  submitSurvey: publicProcedure
    .input(
      z.object({
        appointmentId: z.string().uuid(),
        phone: z.string().min(8),
        rating: z.number().int().min(1).max(5),
        comment: z.string().max(500).optional(),
      }),
    )
    .mutation(async ({ input }) => submitSatisfactionSurvey(input)),

  lowSatisfactionAlerts: protectedProcedure.query(async () => listLowSatisfactionAlerts()),
});
