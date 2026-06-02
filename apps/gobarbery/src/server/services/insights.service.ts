import { and, eq, gte, inArray, lt } from 'drizzle-orm';
import { getDb } from '@/server/db';
import {
  appointments,
  barberCommissions,
  barbers,
  services,
} from '@/server/db/schema';
import { getInactiveClients } from './experience.service';

export async function getWeeklyRevenueForecast() {
  const db = getDb();
  const now = new Date();
  const weekEnd = new Date(now);
  weekEnd.setDate(weekEnd.getDate() + 7);

  const rows = await db
    .select({
      appointment: appointments,
      servicePrice: services.price,
      barberId: appointments.barberId,
      barberName: barbers.name,
      addonsTotal: appointments.addonsTotalCents,
    })
    .from(appointments)
    .innerJoin(services, eq(appointments.serviceId, services.id))
    .leftJoin(barbers, eq(appointments.barberId, barbers.id))
    .where(
      and(
        gte(appointments.scheduledAt, now),
        lt(appointments.scheduledAt, weekEnd),
        inArray(appointments.status, ['pending', 'confirmed']),
      ),
    );

  let projectedRevenueCents = 0;
  let projectedCommissionCents = 0;
  const byDay = new Map<string, number>();

  for (const row of rows) {
    const total = row.servicePrice + (row.addonsTotal ?? 0);
    projectedRevenueCents += total;

    const dayKey = new Date(row.appointment.scheduledAt).toISOString().slice(0, 10);
    byDay.set(dayKey, (byDay.get(dayKey) ?? 0) + total);

    if (row.barberId) {
      const cfg = await db.query.barberCommissions.findFirst({
        where: eq(barberCommissions.barberId, row.barberId),
      });
      const pct = cfg?.servicePercent ?? 50;
      projectedCommissionCents += Math.round((total * pct) / 100);
    }
  }

  return {
    appointmentCount: rows.length,
    projectedRevenueCents,
    projectedCommissionCents,
    byDay: Array.from(byDay.entries()).map(([date, cents]) => ({ date, cents })),
    inactiveClients: await getInactiveClients(45),
  };
}
