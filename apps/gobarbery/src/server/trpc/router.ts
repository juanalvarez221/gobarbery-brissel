import { router } from './trpc';
import { appointmentsRouter } from './routers/appointments';
import { barbersRouter } from './routers/barbers';
import { dashboardRouter } from './routers/dashboard';
import { demoRouter } from './routers/demo';
import { experienceRouter } from './routers/experience';
import { loyaltyRouter } from './routers/loyalty';
import { modulesRouter } from './routers/modules';
import { salesRouter } from './routers/sales';
import { notificationsRouter } from './routers/notifications';
import { servicesRouter } from './routers/services';
import { waitlistRouter } from './routers/waitlist';
import { whatsappRouter } from './routers/whatsapp';

export const appRouter = router({
  barbers: barbersRouter,
  services: servicesRouter,
  appointments: appointmentsRouter,
  dashboard: dashboardRouter,
  notifications: notificationsRouter,
  whatsapp: whatsappRouter,
  demo: demoRouter,
  waitlist: waitlistRouter,
  loyalty: loyaltyRouter,
  modules: modulesRouter,
  sales: salesRouter,
  experience: experienceRouter,
});

export type AppRouter = typeof appRouter;
