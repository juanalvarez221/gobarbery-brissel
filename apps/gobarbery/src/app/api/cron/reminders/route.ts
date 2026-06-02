import { NextRequest, NextResponse } from 'next/server';
import { sendAppointmentReminders } from '@/server/services/notifications.service';

/**
 * Cron job para recordatorios WhatsApp (24h y 2h antes).
 * Vercel Cron: cada hora → GET /api/cron/reminders
 * Header requerido: Authorization: Bearer CRON_SECRET
 */
export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET;

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }

  const result = await sendAppointmentReminders();

  return NextResponse.json({
    ok: true,
    ...result,
    timestamp: new Date().toISOString(),
  });
}
