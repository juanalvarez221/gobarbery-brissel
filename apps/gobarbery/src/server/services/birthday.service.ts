import { randomBytes } from 'crypto';
import { eq } from 'drizzle-orm';
import { LOYALTY_CONFIG } from '@/lib/loyalty/config';
import { getDb } from '@/server/db';
import { appointments, birthdaySessions, clients } from '@/server/db/schema';

function isBirthdayToday(birthday: string | null): boolean {
  if (!birthday) return false;
  const today = new Date();
  const [, month, day] = birthday.split('-').map(Number);
  if (!month || !day) {
    const parts = birthday.split('/');
    if (parts.length === 3) {
      return Number(parts[1]) === today.getMonth() + 1 && Number(parts[0]) === today.getDate();
    }
    return false;
  }
  return month === today.getMonth() + 1 && day === today.getDate();
}

export async function canActivateBirthdayBenefits(clientId: string) {
  const db = getDb();
  const client = await db.query.clients.findFirst({ where: eq(clients.id, clientId) });
  if (!client) return { eligible: false, reason: 'Cliente no encontrado' };

  if (client.visitsLast12Months < LOYALTY_CONFIG.birthdayMinVisits12m) {
    return {
      eligible: false,
      reason: `Requiere al menos ${LOYALTY_CONFIG.birthdayMinVisits12m} visitas en 12 meses`,
    };
  }

  if (!isBirthdayToday(client.birthday)) {
    return { eligible: false, reason: 'Hoy no es el cumpleaños del cliente' };
  }

  return { eligible: true, client };
}

export async function startBirthdaySession(appointmentId: string) {
  const db = getDb();
  const appointment = await db.query.appointments.findFirst({
    where: eq(appointments.id, appointmentId),
  });
  if (!appointment?.clientId) throw new Error('Cita sin cliente');

  const check = await canActivateBirthdayBenefits(appointment.clientId);
  if (!check.eligible) throw new Error(check.reason);

  const qrCode = `GB-DRINK-${randomBytes(6).toString('hex').toUpperCase()}`;

  const [session] = await db
    .insert(birthdaySessions)
    .values({
      appointmentId,
      clientId: appointment.clientId,
      drinkQrCode: qrCode,
    })
    .returning();

  return session;
}

export async function applyBirthdayUpgrade(appointmentId: string, upgradeServiceName: string) {
  const db = getDb();
  const session = await db.query.birthdaySessions.findFirst({
    where: eq(birthdaySessions.appointmentId, appointmentId),
  });
  if (!session) throw new Error('Sesión de cumpleaños no iniciada');

  const [updated] = await db
    .update(birthdaySessions)
    .set({
      upgradeServiceName,
      upgradeAppliedAt: new Date(),
    })
    .where(eq(birthdaySessions.id, session.id))
    .returning();

  return updated;
}

export async function redeemBirthdayDrink(qrCode: string) {
  const db = getDb();
  const session = await db.query.birthdaySessions.findFirst({
    where: eq(birthdaySessions.drinkQrCode, qrCode),
  });
  if (!session) throw new Error('Código QR inválido');
  if (session.drinkRedeemed) throw new Error('Bebida ya reclamada');

  const [updated] = await db
    .update(birthdaySessions)
    .set({ drinkRedeemed: true })
    .where(eq(birthdaySessions.id, session.id))
    .returning();

  return updated;
}

export function hasBirthdayLateCancelWaiver(
  appointmentId: string,
  sessions: { appointmentId: string; lateCancelWaiverUsed: boolean }[],
): boolean {
  const session = sessions.find((s) => s.appointmentId === appointmentId);
  return !!session && !session.lateCancelWaiverUsed;
}
