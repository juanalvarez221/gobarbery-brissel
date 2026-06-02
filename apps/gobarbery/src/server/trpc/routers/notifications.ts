import { publicProcedure, router } from '../trpc';
import { isWhatsAppConfigured } from '@/server/services/whatsapp.service';

export const notificationsRouter = router({
  status: publicProcedure.query(() => ({
    whatsapp: isWhatsAppConfigured(),
    provider: 'meta-cloud-api',
  })),
});
