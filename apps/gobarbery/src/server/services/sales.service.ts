import { and, eq } from 'drizzle-orm';
import { getDb } from '@/server/db';
import {
  appointmentAddons,
  products,
  productUpsells,
  services,
  styleOfWeek,
} from '@/server/db/schema';
import { recordProductSale } from './inventory.service';

export async function getActiveStyleOfWeek() {
  const db = getDb();
  const row = await db.query.styleOfWeek.findFirst({
    where: eq(styleOfWeek.isActive, true),
  });
  if (!row) return null;

  const service = await db.query.services.findFirst({
    where: eq(services.id, row.serviceId),
  });
  if (!service?.isActive) return null;

  return { ...row, service };
}

export async function setStyleOfWeek(params: {
  serviceId: string;
  title: string;
  subtitle?: string;
}) {
  const db = getDb();
  await db.update(styleOfWeek).set({ isActive: false });

  const existing = await db.query.styleOfWeek.findFirst({
    where: eq(styleOfWeek.serviceId, params.serviceId),
  });

  if (existing) {
    const [updated] = await db
      .update(styleOfWeek)
      .set({
        title: params.title,
        subtitle: params.subtitle ?? null,
        isActive: true,
        updatedAt: new Date(),
      })
      .where(eq(styleOfWeek.id, existing.id))
      .returning();
    return updated;
  }

  const [created] = await db
    .insert(styleOfWeek)
    .values({
      serviceId: params.serviceId,
      title: params.title,
      subtitle: params.subtitle ?? null,
      isActive: true,
    })
    .returning();

  return created;
}

export async function getCrossSellOffer(serviceId: string) {
  const db = getDb();
  const service = await db.query.services.findFirst({
    where: eq(services.id, serviceId),
  });
  if (!service) return null;

  const upsells = await db.query.productUpsells.findMany({
    where: eq(productUpsells.isActive, true),
  });

  const match = upsells.find((u) => {
    const cats = u.triggerCategories ?? [];
    if (!cats.length) return true;
    return service.category ? cats.includes(service.category) : false;
  });

  if (!match) return null;

  const product = await db.query.products.findFirst({
    where: and(eq(products.id, match.productId), eq(products.isActive, true)),
  });
  if (!product || product.stock < 1) return null;

  const priceCents = match.exclusivePriceCents ?? product.priceCents;

  return {
    product,
    brandLabel: match.brandLabel,
    pitchText:
      match.pitchText ??
      `Lleva ${product.name}${match.brandLabel ? ` [${match.brandLabel}]` : ''} con precio exclusivo agregándolo a tu cita.`,
    exclusivePriceCents: priceCents,
  };
}

export async function listDrinkProducts() {
  const db = getDb();
  return db.query.products.findMany({
    where: and(eq(products.isActive, true), eq(products.category, 'drink')),
  });
}

export async function attachAppointmentAddons(params: {
  appointmentId: string;
  crossSellProductId?: string;
  drinkProductId?: string;
  recordedBy?: string;
}) {
  const db = getDb();
  let addonsTotal = 0;

  if (params.crossSellProductId) {
    const product = await db.query.products.findFirst({
      where: eq(products.id, params.crossSellProductId),
    });
    if (!product || product.stock < 1) throw new Error('Producto agotado');

    const upsell = await db.query.productUpsells.findFirst({
      where: eq(productUpsells.productId, product.id),
    });
    const unitPrice = upsell?.exclusivePriceCents ?? product.priceCents;

    await db.insert(appointmentAddons).values({
      appointmentId: params.appointmentId,
      productId: product.id,
      addonType: 'cross_sell',
      quantity: 1,
      unitPriceCents: unitPrice,
      productName: product.name,
    });

    await recordProductSale({
      productId: product.id,
      quantity: 1,
      recordedBy: params.recordedBy ?? 'booking',
    });

    addonsTotal += unitPrice;
  }

  if (params.drinkProductId) {
    const drink = await db.query.products.findFirst({
      where: eq(products.id, params.drinkProductId),
    });
    if (!drink || drink.stock < 1) throw new Error('Bebida no disponible');

    const existingDrink = await db.query.appointmentAddons.findFirst({
      where: and(
        eq(appointmentAddons.appointmentId, params.appointmentId),
        eq(appointmentAddons.addonType, 'drink_prepay'),
      ),
    });

    if (!existingDrink) {
      await db.insert(appointmentAddons).values({
        appointmentId: params.appointmentId,
        productId: drink.id,
        addonType: 'drink_prepay',
        quantity: 1,
        unitPriceCents: drink.priceCents,
        productName: drink.name,
      });

      await recordProductSale({
        productId: drink.id,
        quantity: 1,
        recordedBy: params.recordedBy ?? 'booking',
      });

      addonsTotal += drink.priceCents;
    }
  }

  return { addonsTotalCents: addonsTotal };
}
