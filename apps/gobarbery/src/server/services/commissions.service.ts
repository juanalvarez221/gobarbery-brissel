import { eq, gte, inArray, lt, and } from 'drizzle-orm';
import { getDb } from '@/server/db';
import {
  appointments,
  barberCommissions,
  barbers,
  services,
} from '@/server/db/schema';

export async function getBarberCommissionsReport(params?: {
  from?: Date;
  to?: Date;
}) {
  const db = getDb();
  const from = params?.from ?? new Date(new Date().setDate(new Date().getDate() - 30));
  const to = params?.to ?? new Date();

  const allBarbers = await db.query.barbers.findMany({
    where: eq(barbers.isActive, true),
  });

  const rows = await db
    .select({
      barberId: appointments.barberId,
      barberName: barbers.name,
      servicePrice: services.price,
      status: appointments.status,
    })
    .from(appointments)
    .innerJoin(barbers, eq(appointments.barberId, barbers.id))
    .innerJoin(services, eq(appointments.serviceId, services.id))
    .where(
      and(
        gte(appointments.scheduledAt, from),
        lt(appointments.scheduledAt, to),
        inArray(appointments.status, ['completed', 'confirmed']),
      ),
    );

  const commissionMap = new Map<string, { servicePercent: number; productPercent: number }>();
  for (const barber of allBarbers) {
    const cfg = await db.query.barberCommissions.findFirst({
      where: eq(barberCommissions.barberId, barber.id),
    });
    commissionMap.set(barber.id, {
      servicePercent: cfg?.servicePercent ?? 50,
      productPercent: cfg?.productPercent ?? 10,
    });
  }

  const byBarber = new Map<
    string,
    {
      barberName: string;
      appointments: number;
      revenueCents: number;
      commissionCents: number;
      occupancyRate: number;
    }
  >();

  for (const row of rows) {
    if (!row.barberId) continue;
    const cfg = commissionMap.get(row.barberId) ?? { servicePercent: 50, productPercent: 10 };
    const current = byBarber.get(row.barberId) ?? {
      barberName: row.barberName,
      appointments: 0,
      revenueCents: 0,
      commissionCents: 0,
      occupancyRate: 0,
    };
    current.appointments += 1;
    current.revenueCents += row.servicePrice;
    current.commissionCents += Math.round((row.servicePrice * cfg.servicePercent) / 100);
    byBarber.set(row.barberId, current);
  }

  return {
    from: from.toISOString(),
    to: to.toISOString(),
    barbers: Array.from(byBarber.values()),
    totalRevenueCents: rows.reduce((s, r) => s + r.servicePrice, 0),
    totalCommissionCents: Array.from(byBarber.values()).reduce(
      (s, b) => s + b.commissionCents,
      0,
    ),
  };
}

export async function upsertBarberCommission(params: {
  barberId: string;
  servicePercent: number;
  productPercent: number;
}) {
  const db = getDb();
  const existing = await db.query.barberCommissions.findFirst({
    where: eq(barberCommissions.barberId, params.barberId),
  });

  if (existing) {
    const [updated] = await db
      .update(barberCommissions)
      .set({
        servicePercent: params.servicePercent,
        productPercent: params.productPercent,
        updatedAt: new Date(),
      })
      .where(eq(barberCommissions.barberId, params.barberId))
      .returning();
    return updated;
  }

  const [created] = await db
    .insert(barberCommissions)
    .values({
      barberId: params.barberId,
      servicePercent: params.servicePercent,
      productPercent: params.productPercent,
    })
    .returning();

  return created;
}
