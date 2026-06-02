import { NextRequest, NextResponse } from 'next/server';
import {
  sendWhatsAppMessage,
  validateMetaWebhookSignature,
  verifyWebhookToken,
} from '@/server/services/whatsapp.service';

/**
 * Webhook Meta WhatsApp Cloud API
 * https://developers.facebook.com/docs/graph-api/webhooks/getting-started
 *
 * URL: https://tu-dominio.com/api/webhooks/whatsapp
 * Verify token: WHATSAPP_WEBHOOK_VERIFY_TOKEN
 * Campos suscritos: messages
 */

/** Verificación inicial de Meta */
export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  if (mode === 'subscribe' && verifyWebhookToken(token)) {
    return new NextResponse(challenge, { status: 200 });
  }

  return NextResponse.json({ error: 'Token de verificación inválido' }, { status: 403 });
}

/** Mensajes entrantes y estados de entrega */
export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature = req.headers.get('x-hub-signature-256');

  if (process.env.WHATSAPP_APP_SECRET) {
    const valid = validateMetaWebhookSignature(rawBody, signature);
    if (!valid) {
      return NextResponse.json({ error: 'Firma inválida' }, { status: 403 });
    }
  }

  const payload = JSON.parse(rawBody) as {
    entry?: Array<{
      changes?: Array<{
        value?: {
          messages?: Array<{ from: string; text?: { body: string }; type: string }>;
          statuses?: Array<{ id: string; status: string; recipient_id: string }>;
        };
      }>;
    }>;
  };

  for (const entry of payload.entry ?? []) {
    for (const change of entry.changes ?? []) {
      const value = change.value;

      for (const status of value?.statuses ?? []) {
        console.info(`[WhatsApp Meta] ${status.id} → ${status.status}`);
      }

      for (const message of value?.messages ?? []) {
        if (message.type === 'text' && message.text?.body) {
          console.info(`[WhatsApp Meta] Mensaje de ${message.from}: ${message.text.body.slice(0, 80)}`);

          const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
          await sendWhatsAppMessage(
            `+${message.from}`,
            `Gracias por escribir a GoBarbery 💈\n\nGestiona tu cita aquí:\n${appUrl}/mis-citas`,
          );
        }
      }
    }
  }

  return NextResponse.json({ ok: true });
}
