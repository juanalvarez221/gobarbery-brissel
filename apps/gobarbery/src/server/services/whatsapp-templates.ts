import { formatCurrency } from '@repo/utils';
import { getBusinessConfig, getBusinessName } from '@/lib/business-config';

export type AppointmentMessageDetails = {
  clientName: string;
  serviceName: string;
  barberName: string;
  scheduledAt: Date;
  priceCents?: number;
  manageUrl: string;
  appointmentId: string;
};

export function buildConfirmationMessage(d: AppointmentMessageDetails): string {
  const brand = getBusinessName();
  const fecha = d.scheduledAt.toLocaleString('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  });

  const priceLine =
    d.priceCents != null
      ? `\n💰 Total: ${formatCurrency(d.priceCents, 'es-CO', 'COP')}`
      : '';

  return (
    `✅ *${brand} — Cita confirmada*\n\n` +
    `Hola ${d.clientName},\n\n` +
    `Tu cita está agendada:\n` +
    `📋 *${d.serviceName}*\n` +
    `✂️ Barbero: ${d.barberName}\n` +
    `📅 ${fecha}${priceLine}\n\n` +
    `Gestiona tu cita aquí:\n${d.manageUrl}\n\n` +
    `_Responde a este chat si necesitas ayuda._`
  );
}

export function buildCancellationMessage(d: {
  clientName: string;
  serviceName: string;
  scheduledAt: Date;
  withPenalty: boolean;
  penaltyAmountCents?: number;
}): string {
  const brand = getBusinessName();
  const cfg = getBusinessConfig();
  const fecha = d.scheduledAt.toLocaleString('es-CO', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const penaltyLine =
    d.withPenalty && d.penaltyAmountCents
      ? `\n⚠️ Se aplicó penalización: ${formatCurrency(d.penaltyAmountCents, 'es-CO', 'COP')}`
      : '';

  return (
    `❌ *${brand} — Cita cancelada*\n\n` +
    `Hola ${d.clientName},\n\n` +
    `Tu cita de *${d.serviceName}* el ${fecha} fue cancelada.${penaltyLine}\n\n` +
    `¿Quieres reagendar? Visita ${cfg.appUrl}/agendar`
  );
}

export function buildReminderMessage(d: {
  clientName: string;
  serviceName: string;
  barberName: string;
  scheduledAt: Date;
  hoursBefore: 24 | 2;
  manageUrl: string;
}): string {
  const fecha = d.scheduledAt.toLocaleString('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  });

  const urgency =
    d.hoursBefore === 2
      ? '⏰ *Recordatorio final* — tu cita es en 2 horas'
      : '🔔 *Recordatorio* — tu cita es mañana';

  return (
    `${urgency}\n\n` +
    `Hola ${d.clientName},\n\n` +
    `📋 ${d.serviceName}\n` +
    `✂️ ${d.barberName}\n` +
    `📅 ${fecha}\n\n` +
    `Ver o cancelar: ${d.manageUrl}`
  );
}

export function buildPenaltyChargedMessage(d: {
  clientName: string;
  penaltyAmountCents: number;
}): string {
  const brand = getBusinessName();
  return (
    `💳 *${brand} — Comprobante de penalización*\n\n` +
    `Hola ${d.clientName},\n\n` +
    `Se cobró la penalización por cancelación tardía:\n` +
    `*${formatCurrency(d.penaltyAmountCents, 'es-CO', 'COP')}*\n\n` +
    `Gracias por tu comprensión.`
  );
}

export function buildDemoConfirmationMessage(clientName: string): string {
  const brand = getBusinessName();
  const cfg = getBusinessConfig();
  const demoDate = new Date();
  demoDate.setDate(demoDate.getDate() + 1);
  demoDate.setHours(10, 0, 0, 0);

  const fecha = demoDate.toLocaleString('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    `✅ *${brand} — Cita confirmada* (DEMO)\n\n` +
    `Hola ${clientName},\n\n` +
    `Tu cita está agendada:\n` +
    `📋 *Corte Clásico + Barba*\n` +
    `✂️ Barbero: Carlos Mendoza\n` +
    `📅 ${fecha}\n` +
    `💰 Total: ${formatCurrency(5500000, 'es-CO', 'COP')}\n\n` +
    `Gestiona tu cita:\n${cfg.appUrl}/mis-citas\n\n` +
    `_Este es un mensaje de demostración del sistema._`
  );
}

export function getManageAppointmentUrl(appointmentId: string): string {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
  return `${base}/mis-citas?cita=${appointmentId}`;
}
