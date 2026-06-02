import { and, eq } from 'drizzle-orm';
import { getDb } from '@/server/db';
import {
  appointments,
  clients,
  satisfactionSurveys,
} from '@/server/db/schema';
import { sendWhatsAppMessage, isWhatsAppConfigured } from './whatsapp.service';

const CHURN_DAYS = 45;
const SATISFACTION_ALERT_THRESHOLD = 4;

export async function updateClientPreferences(
  clientId: string,
  prefs: {
    preferredMusic?: string;
    preferredFootballTeam?: string;
    preferredTv?: string;
  },
) {
  const db = getDb();
  const [updated] = await db
    .update(clients)
    .set({
      ...(prefs.preferredMusic !== undefined && { preferredMusic: prefs.preferredMusic || null }),
      ...(prefs.preferredFootballTeam !== undefined && {
        preferredFootballTeam: prefs.preferredFootballTeam || null,
      }),
      ...(prefs.preferredTv !== undefined && { preferredTv: prefs.preferredTv || null }),
    })
    .where(eq(clients.id, clientId))
    .returning();

  return updated;
}

export async function getClientPreferencesByPhone(phone: string) {
  const db = getDb();
  const client = await db.query.clients.findFirst({ where: eq(clients.phone, phone) });
  if (!client) return null;

  return {
    preferredMusic: client.preferredMusic,
    preferredFootballTeam: client.preferredFootballTeam,
    preferredTv: client.preferredTv,
  };
}

export async function requestSatisfactionSurveys() {
  const db = getDb();
  const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const minCutoff = new Date(Date.now() - 48 * 60 * 60 * 1000);

  const completed = await db.query.appointments.findMany({
    where: and(eq(appointments.status, 'completed')),
  });

  const toRequest = completed.filter((apt) => {
    const updated = new Date(apt.updatedAt ?? apt.createdAt ?? new Date());
    return updated <= cutoff && updated >= minCutoff && !apt.satisfactionRequestedAt;
  });

  let sent = 0;

  for (const apt of toRequest) {
    if (!apt.clientId) continue;

    const existing = await db.query.satisfactionSurveys.findFirst({
      where: eq(satisfactionSurveys.appointmentId, apt.id),
    });
    if (existing) continue;

    const client = await db.query.clients.findFirst({
      where: eq(clients.id, apt.clientId),
    });
    if (!client) continue;

    await db.insert(satisfactionSurveys).values({
      appointmentId: apt.id,
      clientId: client.id,
    });

    await db
      .update(appointments)
      .set({ satisfactionRequestedAt: new Date() })
      .where(eq(appointments.id, apt.id));

    if (isWhatsAppConfigured()) {
      const base = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
      const link = `${base}/encuesta?cita=${apt.id}&tel=${encodeURIComponent(client.phone)}`;
      const body = `Hola ${client.name}, ¿quedaste 100% satisfecho con tu corte ayer? Califica del 1 al 5 de forma privada (no se publica en Google): ${link}`;
      await sendWhatsAppMessage(client.phone, body).catch(() => null);
    }

    sent += 1;
  }

  return { sent };
}

export async function submitSatisfactionSurvey(params: {
  appointmentId: string;
  phone: string;
  rating: number;
  comment?: string;
}) {
  const db = getDb();

  const client = await db.query.clients.findFirst({
    where: eq(clients.phone, params.phone),
  });
  if (!client) throw new Error('Cliente no encontrado');

  const survey = await db.query.satisfactionSurveys.findFirst({
    where: eq(satisfactionSurveys.appointmentId, params.appointmentId),
  });
  if (!survey || survey.clientId !== client.id) {
    throw new Error('Encuesta no encontrada');
  }

  const adminAlerted = params.rating < SATISFACTION_ALERT_THRESHOLD;

  const [updated] = await db
    .update(satisfactionSurveys)
    .set({
      rating: params.rating,
      comment: params.comment ?? null,
      respondedAt: new Date(),
      adminAlerted,
    })
    .where(eq(satisfactionSurveys.id, survey.id))
    .returning();

  return updated;
}

export async function listLowSatisfactionAlerts() {
  const db = getDb();
  const all = await db.query.satisfactionSurveys.findMany();
  return all.filter(
    (s) => s.adminAlerted && s.rating != null && s.rating < SATISFACTION_ALERT_THRESHOLD,
  );
}

export async function getInactiveClients(days = CHURN_DAYS) {
  const db = getDb();
  const threshold = new Date();
  threshold.setDate(threshold.getDate() - days);

  const allClients = await db.query.clients.findMany();

  return allClients
    .filter((c) => c.totalCompletedVisits >= 2)
    .filter((c) => !c.lastAppointmentAt || new Date(c.lastAppointmentAt) < threshold)
    .map((c) => ({
      id: c.id,
      name: c.name,
      phone: c.phone,
      loyaltyRank: c.loyaltyRank,
      visitsLast12Months: c.visitsLast12Months,
      lastAppointmentAt: c.lastAppointmentAt,
      daysSinceVisit: c.lastAppointmentAt
        ? Math.floor(
            (Date.now() - new Date(c.lastAppointmentAt).getTime()) / (1000 * 60 * 60 * 24),
          )
        : null,
    }))
    .sort((a, b) => (b.daysSinceVisit ?? 0) - (a.daysSinceVisit ?? 0));
}
