import { eq, isNull, and, gte, lte, inArray } from 'drizzle-orm';
import { getDb } from '@/server/db';
import { appointments, barbers, clients, services } from '@/server/db/schema';
import {
  buildCancellationMessage,
  buildConfirmationMessage,
  buildPenaltyChargedMessage,
  buildReminderMessage,
  getManageAppointmentUrl,
  type AppointmentMessageDetails,
} from './whatsapp-templates';
import {
  isWhatsAppConfigured,
  sendWhatsAppMessage,
  sendWhatsAppTemplate,
} from './whatsapp.service';

type SendOptions = {
  phone: string;
  body: string;
  templateName?: string;
  templateParams?: string[];
};

async function sendWhatsApp(opts: SendOptions): Promise<string | null> {
  if (!isWhatsAppConfigured()) return null;

  try {
    if (opts.templateName) {
      const result = await sendWhatsAppTemplate(
        opts.phone,
        opts.templateName,
        opts.templateParams ?? [],
      );
      return result?.messageId ?? null;
    }
    const result = await sendWhatsAppMessage(opts.phone, opts.body);
    return result?.messageId ?? null;
  } catch (error) {
    console.error('[WhatsApp Meta] Error al enviar:', error);
    return null;
  }
}

export async function notifyAppointmentConfirmed(params: {
  appointmentId: string;
  clientName: string;
  clientPhone: string;
  serviceName: string;
  barberName: string;
  scheduledAt: Date;
  priceCents?: number;
}): Promise<string | null> {
  const manageUrl = getManageAppointmentUrl(params.appointmentId);
  const details: AppointmentMessageDetails = { ...params, manageUrl };
  const body = buildConfirmationMessage(details);

  const fecha = params.scheduledAt.toLocaleString('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  });

  const messageId = await sendWhatsApp({
    phone: params.clientPhone,
    body,
    templateName: process.env.WHATSAPP_TEMPLATE_CONFIRM,
    templateParams: [
      params.clientName,
      params.serviceName,
      params.barberName,
      fecha,
      manageUrl,
    ],
  });

  if (messageId) {
    const db = getDb();
    await db
      .update(appointments)
      .set({ whatsappMessageId: messageId })
      .where(eq(appointments.id, params.appointmentId));
  }

  return messageId;
}

export async function notifyAppointmentCancelled(params: {
  clientName: string;
  clientPhone: string;
  serviceName: string;
  scheduledAt: Date;
  withPenalty: boolean;
  penaltyAmountCents?: number;
}): Promise<string | null> {
  const body = buildCancellationMessage(params);
  const fecha = params.scheduledAt.toLocaleString('es-CO', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return sendWhatsApp({
    phone: params.clientPhone,
    body,
    templateName: process.env.WHATSAPP_TEMPLATE_CANCEL,
    templateParams: [
      params.clientName,
      params.serviceName,
      fecha,
      params.withPenalty ? 'Sí' : 'No',
    ],
  });
}

export async function notifyPenaltyCharged(params: {
  clientName: string;
  clientPhone: string;
  penaltyAmountCents: number;
}): Promise<string | null> {
  const body = buildPenaltyChargedMessage(params);
  return sendWhatsApp({ phone: params.clientPhone, body });
}

export async function sendAppointmentReminders(): Promise<{
  sent24h: number;
  sent2h: number;
}> {
  if (!isWhatsAppConfigured()) {
    return { sent24h: 0, sent2h: 0 };
  }

  const db = getDb();
  const now = new Date();
  let sent24h = 0;
  let sent2h = 0;

  const activeStatuses = ['pending', 'confirmed'] as const;

  const in24hStart = new Date(now.getTime() + 23 * 60 * 60 * 1000);
  const in24hEnd = new Date(now.getTime() + 25 * 60 * 60 * 1000);

  const due24h = await db
    .select({
      appointment: appointments,
      clientName: clients.name,
      clientPhone: clients.phone,
      serviceName: services.name,
      barberName: barbers.name,
    })
    .from(appointments)
    .innerJoin(clients, eq(appointments.clientId, clients.id))
    .leftJoin(services, eq(appointments.serviceId, services.id))
    .leftJoin(barbers, eq(appointments.barberId, barbers.id))
    .where(
      and(
        inArray(appointments.status, [...activeStatuses]),
        isNull(appointments.whatsappReminder24hAt),
        gte(appointments.scheduledAt, in24hStart),
        lte(appointments.scheduledAt, in24hEnd),
      ),
    );

  for (const row of due24h) {
    const manageUrl = getManageAppointmentUrl(row.appointment.id);
    const body = buildReminderMessage({
      clientName: row.clientName,
      serviceName: row.serviceName ?? 'Servicio',
      barberName: row.barberName ?? 'Barbero',
      scheduledAt: new Date(row.appointment.scheduledAt),
      hoursBefore: 24,
      manageUrl,
    });

    const messageId = await sendWhatsApp({
      phone: row.clientPhone,
      body,
      templateName: process.env.WHATSAPP_TEMPLATE_REMINDER_24H,
      templateParams: [row.clientName, manageUrl],
    });

    if (messageId) {
      await db
        .update(appointments)
        .set({ whatsappReminder24hAt: new Date() })
        .where(eq(appointments.id, row.appointment.id));
      sent24h++;
    }
  }

  const in2hStart = new Date(now.getTime() + 1.5 * 60 * 60 * 1000);
  const in2hEnd = new Date(now.getTime() + 2.5 * 60 * 60 * 1000);

  const due2h = await db
    .select({
      appointment: appointments,
      clientName: clients.name,
      clientPhone: clients.phone,
      serviceName: services.name,
      barberName: barbers.name,
    })
    .from(appointments)
    .innerJoin(clients, eq(appointments.clientId, clients.id))
    .leftJoin(services, eq(appointments.serviceId, services.id))
    .leftJoin(barbers, eq(appointments.barberId, barbers.id))
    .where(
      and(
        inArray(appointments.status, [...activeStatuses]),
        isNull(appointments.whatsappReminder2hAt),
        gte(appointments.scheduledAt, in2hStart),
        lte(appointments.scheduledAt, in2hEnd),
      ),
    );

  for (const row of due2h) {
    const manageUrl = getManageAppointmentUrl(row.appointment.id);
    const body = buildReminderMessage({
      clientName: row.clientName,
      serviceName: row.serviceName ?? 'Servicio',
      barberName: row.barberName ?? 'Barbero',
      scheduledAt: new Date(row.appointment.scheduledAt),
      hoursBefore: 2,
      manageUrl,
    });

    const messageId = await sendWhatsApp({
      phone: row.clientPhone,
      body,
      templateName: process.env.WHATSAPP_TEMPLATE_REMINDER_2H,
      templateParams: [row.clientName, manageUrl],
    });

    if (messageId) {
      await db
        .update(appointments)
        .set({ whatsappReminder2hAt: new Date() })
        .where(eq(appointments.id, row.appointment.id));
      sent2h++;
    }
  }

  return { sent24h, sent2h };
}
