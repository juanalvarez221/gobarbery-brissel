import { publicProcedure, router } from '../trpc';

export const ordersRouter = router({
  health: publicProcedure.query(() => ({ ok: true })),
});
