import { z } from 'zod';
import { TRPCError } from '@trpc/server';
import { router, publicProcedure } from '../trpc';
import {
  discoverMetaWhatsAppConfig,
  listMessageTemplates,
  validatePhoneNumberId,
} from '@/server/services/meta-setup.service';
import { isWhatsAppConfigured, sendWhatsAppMessage } from '@/server/services/whatsapp.service';
import { updateEnvLocal } from '@/server/services/env-local.service';

export const whatsappRouter = router({
  status: publicProcedure.query(() => ({
    configured: isWhatsAppConfigured(),
    hasToken: !!process.env.WHATSAPP_ACCESS_TOKEN,
    phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID ?? null,
    wabaId: process.env.WHATSAPP_WABA_ID ?? null,
    webhookUrl: `${process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'}/api/webhooks/whatsapp`,
    verifyToken: process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN ?? null,
    templates: {
      confirm: process.env.WHATSAPP_TEMPLATE_CONFIRM ?? null,
      cancel: process.env.WHATSAPP_TEMPLATE_CANCEL ?? null,
      reminder24h: process.env.WHATSAPP_TEMPLATE_REMINDER_24H ?? null,
      reminder2h: process.env.WHATSAPP_TEMPLATE_REMINDER_2H ?? null,
    },
  })),

  discover: publicProcedure
    .input(
      z.object({
        accessToken: z.string().min(50),
        phoneNumberId: z.string().optional(),
      }),
    )
    .mutation(async ({ input }) => {
      const discovery = await discoverMetaWhatsAppConfig(input.accessToken);

      if (input.phoneNumberId) {
        const validation = await validatePhoneNumberId(
          input.accessToken,
          input.phoneNumberId,
        );
        if (validation.ok) {
          discovery.phoneNumberId = input.phoneNumberId;
          discovery.displayPhoneNumber = validation.displayPhoneNumber;
          discovery.verifiedName = validation.verifiedName;
        } else {
          discovery.errors.push(validation.error ?? 'Phone Number ID inválido');
        }
      }

      let templates: Awaited<ReturnType<typeof listMessageTemplates>> = [];
      if (discovery.wabaId) {
        templates = await listMessageTemplates(input.accessToken, discovery.wabaId);
      }

      return { discovery, templates: templates.filter((t) => t.status === 'APPROVED') };
    }),

  testMessage: publicProcedure
    .input(
      z.object({
        accessToken: z.string().min(50),
        phoneNumberId: z.string().min(5),
        toPhone: z.string().regex(/^\+[1-9]\d{6,14}$/),
      }),
    )
    .mutation(async ({ input }) => {
      const validation = await validatePhoneNumberId(input.accessToken, input.phoneNumberId);
      if (!validation.ok) {
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: validation.error ?? 'Phone Number ID inválido',
        });
      }

      const prevToken = process.env.WHATSAPP_ACCESS_TOKEN;
      const prevPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
      process.env.WHATSAPP_ACCESS_TOKEN = input.accessToken;
      process.env.WHATSAPP_PHONE_NUMBER_ID = input.phoneNumberId;

      try {
        const result = await sendWhatsAppMessage(
          input.toPhone,
          '✅ GoBarbery conectado correctamente con Meta WhatsApp Cloud API.\n\nTu sistema de citas está listo.',
        );
        return {
          ok: !!result,
          messageId: result?.messageId,
          displayPhoneNumber: validation.displayPhoneNumber,
        };
      } finally {
        process.env.WHATSAPP_ACCESS_TOKEN = prevToken;
        process.env.WHATSAPP_PHONE_NUMBER_ID = prevPhoneId;
      }
    }),

  saveConfig: publicProcedure
    .input(
      z.object({
        accessToken: z.string().min(50),
        phoneNumberId: z.string().min(5),
        wabaId: z.string().optional(),
        appSecret: z.string().optional(),
        templateConfirm: z.string().optional(),
        templateCancel: z.string().optional(),
      }),
    )
    .mutation(async ({ input }) => {
      const validation = await validatePhoneNumberId(input.accessToken, input.phoneNumberId);
      if (!validation.ok) {
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: validation.error ?? 'Phone Number ID inválido',
        });
      }

      updateEnvLocal({
        WHATSAPP_ACCESS_TOKEN: input.accessToken,
        WHATSAPP_PHONE_NUMBER_ID: input.phoneNumberId,
        ...(input.wabaId ? { WHATSAPP_WABA_ID: input.wabaId } : {}),
        ...(input.appSecret ? { WHATSAPP_APP_SECRET: input.appSecret } : {}),
        ...(input.templateConfirm ? { WHATSAPP_TEMPLATE_CONFIRM: input.templateConfirm } : {}),
        ...(input.templateCancel ? { WHATSAPP_TEMPLATE_CANCEL: input.templateCancel } : {}),
      });

      return {
        ok: true,
        displayPhoneNumber: validation.displayPhoneNumber,
        message: 'Configuración guardada en .env.local. Reinicia pnpm dev.',
      };
    }),
});
