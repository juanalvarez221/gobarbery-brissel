import { initTRPC, TRPCError } from '@trpc/server';
import superjson from 'superjson';
import type { Context } from './context';

const t = initTRPC.context<Context>().create({
  transformer: superjson,
});

export const router = t.router;
export const publicProcedure = t.procedure;

export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.session?.user) {
    throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Sesión requerida' });
  }

  const role = (ctx.session.user as { role?: string }).role;
  if (role !== 'admin' && role !== 'super-admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Acceso denegado' });
  }

  return next({
    ctx: {
      ...ctx,
      session: ctx.session,
    },
  });
});
