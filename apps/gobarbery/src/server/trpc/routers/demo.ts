import { publicProcedure, router } from '../trpc';
import { z } from 'zod';
import { getBusinessConfig } from '@/lib/business-config';
import { runWhatsAppDemo } from '@/server/services/demo.service';
import { getActivePhoneInfo, isWhatsAppConfigured } from '@/server/services/whatsapp.service';

export const demoRouter = router({
  config: publicProcedure.query(() => {
    const cfg = getBusinessConfig();
    const phone = getActivePhoneInfo();
    return {
      businessName: cfg.name,
      tagline: cfg.tagline,
      demoMode: cfg.demoMode,
      demoTestRecipient: cfg.demoTestRecipient,
      whatsappConfigured: isWhatsAppConfigured(),
      activePhoneNumberId: phone.phoneNumberId,
      appUrl: cfg.appUrl,
    };
  }),

  sendWhatsAppDemo: publicProcedure
    .input(
      z
        .object({
          phone: z.string().regex(/^\+[1-9]\d{6,14}$/).optional(),
          clientName: z.string().min(2).optional(),
        })
        .optional(),
    )
    .mutation(async ({ input }) => {
      return runWhatsAppDemo(
        input?.phone ?? getBusinessConfig().demoTestRecipient,
        input?.clientName ?? 'Juan',
      );
    }),
});
