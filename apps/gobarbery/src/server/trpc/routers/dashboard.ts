import { and, count, desc, eq, gte, inArray, lt } from 'drizzle-orm';
import { getDb } from '@/server/db';
import { appointments, barbers, clients, services } from '@/server/db/schema';
import { getWeeklyRevenueForecast } from '@/server/services/insights.service';
import { protectedProcedure, router } from '../trpc';

function startOfDay(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

function startOfWeek(date: Date) {
  const d = startOfDay(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d;
}

export const dashboardRouter = router({
  stats: protectedProcedure.query(async () => {
    const db = getDb();
    const now = new Date();
    const todayStart = startOfDay(now);
    const tomorrowStart = new Date(todayStart);
    tomorrowStart.setDate(tomorrowStart.getDate() + 1);
    const weekStart = startOfWeek(now);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 7);

    const activeStatuses = ['pending', 'confirmed', 'completed'] as const;

    const [todayRow] = await db
      .select({ value: count() })
      .from(appointments)
      .where(
        and(
          gte(appointments.scheduledAt, todayStart),
          lt(appointments.scheduledAt, tomorrowStart),
          inArray(appointments.status, [...activeStatuses]),
        ),
      );

    const [weekRow] = await db
      .select({ value: count() })
      .from(appointments)
      .where(
        and(
          gte(appointments.scheduledAt, weekStart),
          lt(appointments.scheduledAt, weekEnd),
          inArray(appointments.status, [...activeStatuses]),
        ),
      );

    const revenueRows = await db
      .select({ price: services.price })
      .from(appointments)
      .innerJoin(services, eq(appointments.serviceId, services.id))
      .where(
        and(
          gte(appointments.scheduledAt, weekStart),
          lt(appointments.scheduledAt, weekEnd),
          inArray(appointments.status, ['confirmed', 'completed']),
        ),
      );

    const revenueThisWeekCents = revenueRows.reduce((sum, row) => sum + row.price, 0);

    const [pendingRow] = await db
      .select({ value: count() })
      .from(appointments)
      .where(eq(appointments.status, 'pending'));

    const upcomingToday = await db
      .select({
        id: appointments.id,
        scheduledAt: appointments.scheduledAt,
        status: appointments.status,
        clientName: clients.name,
        serviceName: services.name,
        barberName: barbers.name,
      })
      .from(appointments)
      .leftJoin(clients, eq(appointments.clientId, clients.id))
      .leftJoin(services, eq(appointments.serviceId, services.id))
      .leftJoin(barbers, eq(appointments.barberId, barbers.id))
      .where(
        and(
          gte(appointments.scheduledAt, todayStart),
          lt(appointments.scheduledAt, tomorrowStart),
          inArray(appointments.status, ['pending', 'confirmed']),
        ),
      )
      .orderBy(appointments.scheduledAt)
      .limit(8);

    return {
      appointmentsToday: todayRow?.value ?? 0,
      appointmentsThisWeek: weekRow?.value ?? 0,
      revenueThisWeekCents,
      pendingCount: pendingRow?.value ?? 0,
      upcomingToday,
    };
  }),

  weeklyForecast: protectedProcedure.query(async () => getWeeklyRevenueForecast()),
});
