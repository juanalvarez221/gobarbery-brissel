import { TRPCError } from '@trpc/server';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { BUSINESS_SERVICES, pesosToCents } from '@/lib/services-catalog';
import { serviceAdminSchema, serviceUpdateSchema } from '@/lib/validations/admin';
import { getDb } from '@/server/db';
import { getActiveStyleOfWeek } from '@/server/services/sales.service';
import { services } from '@/server/db/schema';
import { protectedProcedure, publicProcedure, router } from '../trpc';

function mapCatalogServices() {
  return BUSINESS_SERVICES.map((service, index) => ({
    id: `fallback-${index + 1}`,
    name: service.name,
    description: service.description ?? null,
    durationMinutes: service.durationMinutes,
    price: pesosToCents(service.pricePesos),
    category: service.category,
    isPopular: service.isPopular ?? false,
    isActive: true,
    imageUrl: null,
  }));
}

function pesosToCentsLocal(pesos: number) {
  return Math.round(pesos * 100);
}

function centsToPesos(cents: number) {
  return cents / 100;
}

function sortWithStyleOfWeek<T extends { id: string }>(
  list: T[],
  style: { serviceId: string } | null,
): (T & { isStyleOfWeek?: boolean })[] {
  if (!style) return list;
  const featured = list.find((s) => s.id === style.serviceId);
  const rest = list.filter((s) => s.id !== style.serviceId);
  if (!featured) return list;
  return [{ ...featured, isStyleOfWeek: true }, ...rest.map((s) => ({ ...s, isStyleOfWeek: false }))];
}

export const servicesRouter = router({
  list: publicProcedure
    .input(z.object({ category: z.string().optional() }).optional())
    .query(async ({ input }) => {
      try {
        const db = getDb();
        const all = await db.query.services.findMany({
          where: eq(services.isActive, true),
          orderBy: (s, { desc, asc }) => [desc(s.isPopular), asc(s.name)],
        });
        const sorted = sortWithStyleOfWeek(all, await getActiveStyleOfWeek());
        const list = sorted.length > 0 ? sorted : mapCatalogServices();
        if (input?.category) {
          return list.filter((s) => s.category === input.category);
        }
        return list;
      } catch {
        const all = mapCatalogServices();
        if (input?.category) {
          return all.filter((s) => s.category === input.category);
        }
        return all;
      }
    }),

  byId: publicProcedure.input(z.object({ id: z.string().uuid() })).query(async ({ input }) => {
    const db = getDb();
    return db.query.services.findFirst({
      where: eq(services.id, input.id),
    });
  }),

  listAll: protectedProcedure.query(async () => {
    const db = getDb();
    const rows = await db.query.services.findMany({
      orderBy: (s, { asc }) => [asc(s.category), asc(s.name)],
    });
    return rows.map((s) => ({ ...s, pricePesos: centsToPesos(s.price) }));
  }),

  create: protectedProcedure.input(serviceAdminSchema).mutation(async ({ input }) => {
    const db = getDb();
    const [created] = await db
      .insert(services)
      .values({
        name: input.name,
        description: input.description || null,
        durationMinutes: input.durationMinutes,
        price: pesosToCentsLocal(input.pricePesos),
        category: input.category || null,
        imageUrl: input.imageUrl || null,
        isPopular: input.isPopular ?? false,
        isActive: true,
      })
      .returning();

    return { ...created, pricePesos: centsToPesos(created.price) };
  }),

  update: protectedProcedure.input(serviceUpdateSchema).mutation(async ({ input }) => {
    const db = getDb();
    const { id, pricePesos, ...data } = input;

    const existing = await db.query.services.findFirst({ where: eq(services.id, id) });
    if (!existing) {
      throw new TRPCError({ code: 'NOT_FOUND', message: 'Servicio no encontrado' });
    }

    const [updated] = await db
      .update(services)
      .set({
        ...(data.name !== undefined && { name: data.name }),
        ...(data.description !== undefined && { description: data.description || null }),
        ...(data.durationMinutes !== undefined && { durationMinutes: data.durationMinutes }),
        ...(pricePesos !== undefined && { price: pesosToCentsLocal(pricePesos) }),
        ...(data.category !== undefined && { category: data.category || null }),
        ...(data.imageUrl !== undefined && { imageUrl: data.imageUrl || null }),
        ...(data.isPopular !== undefined && { isPopular: data.isPopular }),
        ...(data.isActive !== undefined && { isActive: data.isActive }),
      })
      .where(eq(services.id, id))
      .returning();

    return { ...updated, pricePesos: centsToPesos(updated.price) };
  }),
});
