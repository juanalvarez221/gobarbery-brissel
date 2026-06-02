import { and, eq, gt, gte, inArray, lt } from 'drizzle-orm';
import { getDb } from '@/server/db';
import {
  appointments,
  barberBlockedSlots,
  barberSchedules,
  services,
} from '@/server/db/schema';

const SLOT_INTERVAL_MIN = 15;
const ACTIVE_STATUSES = ['pending', 'confirmed'] as const;

function parseTime(timeStr: string): { hours: number; minutes: number } {
  const parts = timeStr.split(':');
  return { hours: Number(parts[0]), minutes: Number(parts[1] ?? 0) };
}

export async function getAvailableSlots(params: {
  barberId: string;
  serviceId: string;
  date: string;
}): Promise<Date[]> {
  const db = getDb();

  const service = await db.query.services.findFirst({
    where: eq(services.id, params.serviceId),
  });
  if (!service) return [];

  const [year, month, day] = params.date.split('-').map(Number);
  const dayStart = new Date(year, month - 1, day, 0, 0, 0, 0);
  const dayOfWeek = dayStart.getDay();

  const schedule = await db.query.barberSchedules.findFirst({
    where: and(
      eq(barberSchedules.barberId, params.barberId),
      eq(barberSchedules.dayOfWeek, dayOfWeek),
    ),
  });
  if (!schedule) return [];

  const durationMs = service.durationMinutes * 60 * 1000;
  const { hours: startH, minutes: startM } = parseTime(String(schedule.startTime));
  const { hours: endH, minutes: endM } = parseTime(String(schedule.endTime));

  const workStart = new Date(year, month - 1, day, startH, startM, 0, 0);
  const workEnd = new Date(year, month - 1, day, endH, endM, 0, 0);
  const dayEnd = new Date(year, month - 1, day + 1, 0, 0, 0, 0);

  const existingAppointments = await db
    .select()
    .from(appointments)
    .where(
      and(
        eq(appointments.barberId, params.barberId),
        gte(appointments.scheduledAt, dayStart),
        lt(appointments.scheduledAt, dayEnd),
        inArray(appointments.status, [...ACTIVE_STATUSES]),
      ),
    );

  const blocked = await db
    .select()
    .from(barberBlockedSlots)
    .where(
      and(
        eq(barberBlockedSlots.barberId, params.barberId),
        lt(barberBlockedSlots.startAt, dayEnd),
        gt(barberBlockedSlots.endAt, dayStart),
      ),
    );

  const slots: Date[] = [];
  const now = new Date();
  let cursor = new Date(workStart);

  while (cursor.getTime() + durationMs <= workEnd.getTime()) {
    const slotEnd = new Date(cursor.getTime() + durationMs);

    if (cursor > now) {
      const overlapsAppointment = existingAppointments.some((apt) => {
        const aptStart = new Date(apt.scheduledAt);
        const aptEnd = new Date(apt.endsAt);
        return cursor < aptEnd && slotEnd > aptStart;
      });

      const overlapsBlock = blocked.some(
        (b) => cursor < new Date(b.endAt) && slotEnd > new Date(b.startAt),
      );

      if (!overlapsAppointment && !overlapsBlock) {
        slots.push(new Date(cursor));
      }
    }

    cursor = new Date(cursor.getTime() + SLOT_INTERVAL_MIN * 60 * 1000);
  }

  return slots;
}
