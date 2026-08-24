import { TRPCError } from '@trpc/server';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { slugify } from '@/lib/utils';
import { BUSINESS_BARBERS } from '@/lib/barbers-catalog';
import { barberAdminSchema, barberUpdateSchema } from '@/lib/validations/admin';
import { getDb } from '@/server/db';
import { barberSchedules, barbers } from '@/server/db/schema';
import { protectedProcedure, publicProcedure, router } from '../trpc';

function mapCatalogBarbers() {
  return BUSINESS_BARBERS.map((barber, index) => ({
    id: `fallback-${index + 1}`,
    name: barber.name,
    slug: barber.slug,
    bio: barber.bio,
    specialties: barber.specialties,
    photoUrl: barber.photoUrl,
    instagramUrl: null,
    isActive: true,
    order: barber.order,
  }));
}

export const barbersRouter = router({
  list: publicProcedure.query(async () => {
    try {
      const db = getDb();
      const rows = await db.query.barbers.findMany({
        where: eq(barbers.isActive, true),
        orderBy: (b, { asc }) => [asc(b.order)],
      });
      // Si la BD está vacía, usa el catálogo para no bloquear el flujo de UI
      return rows.length > 0 ? rows : mapCatalogBarbers();
    } catch {
      return mapCatalogBarbers();
    }
  }),

  bySlug: publicProcedure.input(z.object({ slug: z.string() })).query(async ({ input }) => {
    const db = getDb();
    return db.query.barbers.findFirst({
      where: eq(barbers.slug, input.slug),
    });
  }),

  listAll: protectedProcedure.query(async () => {
    const db = getDb();
    return db.query.barbers.findMany({
      orderBy: (b, { asc }) => [asc(b.order), asc(b.name)],
    });
  }),

  create: protectedProcedure.input(barberAdminSchema).mutation(async ({ input }) => {
    const db = getDb();
    const baseSlug = slugify(input.name);
    let slug = baseSlug;
    let suffix = 1;

    while (await db.query.barbers.findFirst({ where: eq(barbers.slug, slug) })) {
      slug = `${baseSlug}-${suffix++}`;
    }

    const [created] = await db
      .insert(barbers)
      .values({
        name: input.name,
        slug,
        bio: input.bio || null,
        specialties: input.specialties,
        photoUrl: input.photoUrl || null,
        instagramUrl: input.instagramUrl || null,
        order: input.order,
        isActive: true,
      })
      .returning();

    for (let day = 1; day <= 5; day++) {
      await db.insert(barberSchedules).values({
        barberId: created.id,
        dayOfWeek: day,
        startTime: '09:00',
        endTime: '18:00',
      });
    }

    return created;
  }),

  update: protectedProcedure.input(barberUpdateSchema).mutation(async ({ input }) => {
    const db = getDb();
    const { id, ...data } = input;

    const existing = await db.query.barbers.findFirst({ where: eq(barbers.id, id) });
    if (!existing) {
      throw new TRPCError({ code: 'NOT_FOUND', message: 'Barbero no encontrado' });
    }

    const [updated] = await db
      .update(barbers)
      .set({
        ...(data.name !== undefined && { name: data.name }),
        ...(data.bio !== undefined && { bio: data.bio || null }),
        ...(data.specialties !== undefined && { specialties: data.specialties }),
        ...(data.photoUrl !== undefined && { photoUrl: data.photoUrl || null }),
        ...(data.instagramUrl !== undefined && { instagramUrl: data.instagramUrl || null }),
        ...(data.order !== undefined && { order: data.order }),
        ...(data.isActive !== undefined && { isActive: data.isActive }),
      })
      .where(eq(barbers.id, id))
      .returning();

    return updated;
  }),
});
