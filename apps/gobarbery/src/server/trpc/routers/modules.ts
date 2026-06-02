import { z } from 'zod';
import {
  applyBirthdayUpgrade,
  redeemBirthdayDrink,
  startBirthdaySession,
} from '@/server/services/birthday.service';
import { getBarberCommissionsReport, upsertBarberCommission } from '@/server/services/commissions.service';
import {
  getLowStockAlerts,
  listInventorySummary,
  recordProductSale,
  recordWaste,
} from '@/server/services/inventory.service';
import { protectedProcedure, router } from '../trpc';

export const modulesRouter = router({
  birthdayStartSession: protectedProcedure
    .input(z.object({ appointmentId: z.string().uuid() }))
    .mutation(async ({ input }) => startBirthdaySession(input.appointmentId)),

  birthdayApplyUpgrade: protectedProcedure
    .input(
      z.object({
        appointmentId: z.string().uuid(),
        upgradeServiceName: z.string().min(2),
      }),
    )
    .mutation(async ({ input }) =>
      applyBirthdayUpgrade(input.appointmentId, input.upgradeServiceName),
    ),

  birthdayRedeemDrink: protectedProcedure
    .input(z.object({ qrCode: z.string().min(6) }))
    .mutation(async ({ input }) => redeemBirthdayDrink(input.qrCode)),

  inventorySummary: protectedProcedure.query(async () => listInventorySummary()),

  inventoryLowStock: protectedProcedure.query(async () => getLowStockAlerts()),

  inventoryRecordSale: protectedProcedure
    .input(
      z.object({
        productId: z.string().uuid(),
        quantity: z.number().int().positive(),
      }),
    )
    .mutation(async ({ input, ctx }) =>
      recordProductSale({
        ...input,
          recordedBy: ctx.session.user?.email ?? undefined,
        }),
      ),

    inventoryRecordWaste: protectedProcedure
    .input(
      z.object({
        productId: z.string().uuid().optional(),
        supplyId: z.string().uuid().optional(),
        quantity: z.number().int().positive(),
        note: z.string().min(3),
      }),
    )
    .mutation(async ({ input, ctx }) =>
      recordWaste({ ...input, recordedBy: ctx.session.user?.email ?? undefined }),
    ),

  financeCommissions: protectedProcedure
    .input(
      z
        .object({
          from: z.coerce.date().optional(),
          to: z.coerce.date().optional(),
        })
        .optional(),
    )
    .query(async ({ input }) => getBarberCommissionsReport(input)),

  financeSetCommission: protectedProcedure
    .input(
      z.object({
        barberId: z.string().uuid(),
        servicePercent: z.number().int().min(0).max(100),
        productPercent: z.number().int().min(0).max(100),
      }),
    )
    .mutation(async ({ input }) => upsertBarberCommission(input)),
});
