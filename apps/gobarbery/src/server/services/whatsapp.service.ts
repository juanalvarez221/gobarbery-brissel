import { createHmac, timingSafeEqual } from 'crypto';
import { getActiveWhatsAppPhoneNumberId } from '@/lib/business-config';

const API_VERSION = process.env.WHATSAPP_API_VERSION ?? 'v25.0';

export type WhatsAppSendResult = {
  messageId: string;
};

type MetaSendResponse = {
  messages?: { id: string }[];
  error?: { message: string; code: number; error_subcode?: number };
};

function getAccessToken(): string | undefined {
  return process.env.WHATSAPP_ACCESS_TOKEN;
}

export function isWhatsAppConfigured(): boolean {
  return !!(getAccessToken() && getActiveWhatsAppPhoneNumberId());
}

export function toMetaPhone(phoneE164: string): string {
  return phoneE164.replace(/\D/g, '');
}

async function callMetaApi(body: Record<string, unknown>): Promise<WhatsAppSendResult | null> {
  const accessToken = getAccessToken();
  const phoneNumberId = getActiveWhatsAppPhoneNumberId();

  if (!accessToken || !phoneNumberId) {
    console.warn('[WhatsApp Meta] No configurado — mensaje no enviado');
    return null;
  }

  const url = `https://graph.facebook.com/${API_VERSION}/${phoneNumberId}/messages`;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  const data = (await res.json()) as MetaSendResponse;

  if (!res.ok || data.error) {
    throw new Error(data.error?.message ?? `Meta API error ${res.status}`);
  }

  const messageId = data.messages?.[0]?.id;
  if (!messageId) return null;

  return { messageId };
}

export async function sendWhatsAppMessage(
  toPhoneE164: string,
  body: string,
): Promise<WhatsAppSendResult | null> {
  return callMetaApi({
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to: toMetaPhone(toPhoneE164),
    type: 'text',
    text: { preview_url: true, body },
  });
}

export async function sendWhatsAppTemplate(
  toPhoneE164: string,
  templateName: string,
  bodyParameters: string[] = [],
  languageCode = 'es',
): Promise<WhatsAppSendResult | null> {
  const template: Record<string, unknown> = {
    name: templateName,
    language: { code: languageCode },
  };

  if (bodyParameters.length > 0) {
    template.components = [
      {
        type: 'body',
        parameters: bodyParameters.map((text) => ({ type: 'text', text })),
      },
    ];
  }

  return callMetaApi({
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to: toMetaPhone(toPhoneE164),
    type: 'template',
    template,
  });
}

export function verifyWebhookToken(token: string | null): boolean {
  const expected = process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN;
  return !!(expected && token === expected);
}

export function validateMetaWebhookSignature(
  rawBody: string,
  signatureHeader: string | null,
): boolean {
  const appSecret = process.env.WHATSAPP_APP_SECRET;
  if (!appSecret || !signatureHeader?.startsWith('sha256=')) return false;

  const expected = createHmac('sha256', appSecret).update(rawBody).digest('hex');
  const received = signatureHeader.slice(7);

  try {
    return timingSafeEqual(Buffer.from(expected), Buffer.from(received));
  } catch {
    return false;
  }
}

export function getActivePhoneInfo() {
  return {
    phoneNumberId: getActiveWhatsAppPhoneNumberId(),
    demoMode: process.env.WHATSAPP_DEMO_MODE === 'true',
  };
}
