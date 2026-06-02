import { readFileSync, writeFileSync, existsSync } from 'fs';
import { resolve } from 'path';

const ENV_PATH = resolve(process.cwd(), '.env.local');

export function updateEnvLocal(updates: Record<string, string>): void {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Configuración por UI solo disponible en desarrollo');
  }

  let content = existsSync(ENV_PATH) ? readFileSync(ENV_PATH, 'utf8') : '';
  const lines = content ? content.split('\n') : [];
  const map = new Map<string, string>();

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    map.set(trimmed.slice(0, eq), trimmed.slice(eq + 1));
  }

  for (const [key, value] of Object.entries(updates)) {
    if (value) map.set(key, value);
  }

  const order = [
    'DATABASE_URL',
    'AUTH_SECRET',
    'NEXTAUTH_SECRET',
    'NEXTAUTH_URL',
    'ADMIN_EMAIL',
    'ADMIN_PASSWORD',
    'WHATSAPP_ACCESS_TOKEN',
    'WHATSAPP_PHONE_NUMBER_ID',
    'WHATSAPP_WABA_ID',
    'WHATSAPP_API_VERSION',
    'WHATSAPP_WEBHOOK_VERIFY_TOKEN',
    'WHATSAPP_APP_SECRET',
    'WHATSAPP_TEMPLATE_CONFIRM',
    'WHATSAPP_TEMPLATE_CANCEL',
    'WHATSAPP_TEMPLATE_REMINDER_24H',
    'WHATSAPP_TEMPLATE_REMINDER_2H',
    'CRON_SECRET',
    'NEXT_PUBLIC_APP_URL',
    'CANCEL_WINDOW_HOURS',
    'PENALTY_PERCENTAGE',
  ];

  const written = new Set<string>();
  const out: string[] = [];

  for (const key of order) {
    if (map.has(key)) {
      out.push(`${key}=${map.get(key)}`);
      written.add(key);
    }
  }

  for (const [key, value] of map) {
    if (!written.has(key)) out.push(`${key}=${value}`);
  }

  writeFileSync(ENV_PATH, out.join('\n') + '\n', 'utf8');

  for (const [key, value] of Object.entries(updates)) {
    if (value) process.env[key] = value;
  }
}
