import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { FALLBACK_PRODUCTS } from '@/lib/products-catalog';
import { getDb } from '@/server/db';
import { products } from '@/server/db/schema';
import { publicProcedure, router } from '../trpc';

export const productsRouter = router({
  list: publicProcedure
    .input(
      z
        .object({
          category: z.string().optional(),
          featured: z.boolean().optional(),
        })
        .optional(),
    )
    .query(async ({ input }) => {
      try {
        const db = getDb();
        const all = await db.query.products.findMany({
          where: eq(products.isActive, true),
        });
        return all.filter((p) => {
          if (input?.category && p.category !== input.category) return false;
          if (input?.featured && !p.isFeatured) return false;
          return true;
        });
      } catch {
        return FALLBACK_PRODUCTS.filter((p) => {
          if (input?.category && p.category !== input.category) return false;
          if (input?.featured && !p.isFeatured) return false;
          return true;
        });
      }
    }),

  bySlug: publicProcedure.input(z.object({ slug: z.string() })).query(async ({ input }) => {
    try {
      const db = getDb();
      const product = await db.query.products.findFirst({
        where: eq(products.slug, input.slug),
      });
      if (product) return product;
    } catch {
      // fallback abajo
    }
    return FALLBACK_PRODUCTS.find((p) => p.slug === input.slug) ?? null;
  }),
});
