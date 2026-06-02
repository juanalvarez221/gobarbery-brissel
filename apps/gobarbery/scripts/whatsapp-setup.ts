import { readFileSync, writeFileSync, existsSync } from 'fs';
import { resolve } from 'path';
import { randomBytes } from 'crypto';
import { discoverMetaWhatsAppConfig } from '../src/server/services/meta-setup.service';

const envPath = resolve(__dirname, '../.env.local');

function loadEnvFile(): Record<string, string> {
  if (!existsSync(envPath)) return {};
  const lines = readFileSync(envPath, 'utf8').split('\n');
  const env: Record<string, string> = {};
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    env[trimmed.slice(0, eq)] = trimmed.slice(eq + 1);
  }
  return env;
}

function saveEnvFile(env: Record<string, string>) {
  const keys = [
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

  const defaults: Record<string, string> = {
    DATABASE_URL: 'postgresql://postgres:postgres@localhost:5432/gobarbery',
    AUTH_SECRET: randomBytes(32).toString('hex'),
    NEXTAUTH_SECRET: randomBytes(32).toString('hex'),
    NEXTAUTH_URL: 'http://localhost:3000',
    ADMIN_EMAIL: 'admin@gobarbery.com',
    ADMIN_PASSWORD: 'admin123',
    WHATSAPP_API_VERSION: 'v21.0',
    WHATSAPP_WEBHOOK_VERIFY_TOKEN: randomBytes(16).toString('hex'),
    CRON_SECRET: randomBytes(16).toString('hex'),
    NEXT_PUBLIC_APP_URL: 'http://localhost:3000',
    CANCEL_WINDOW_HOURS: '24',
    PENALTY_PERCENTAGE: '50',
  };

  const merged = { ...defaults, ...env };
  const lines = keys.map((k) => `${k}=${merged[k] ?? ''}`);
  writeFileSync(envPath, lines.join('\n') + '\n', 'utf8');
}

async function main() {
  let env = loadEnvFile();

  const tokenArg = process.argv.find((a) => a.startsWith('--token='));
  if (tokenArg) {
    env.WHATSAPP_ACCESS_TOKEN = tokenArg.replace('--token=', '');
  }

  const phoneArg = process.argv.find((a) => a.startsWith('--phone-id='));
  if (phoneArg) {
    env.WHATSAPP_PHONE_NUMBER_ID = phoneArg.replace('--phone-id=', '');
  }

  if (!env.WHATSAPP_ACCESS_TOKEN) {
    console.error('❌ Falta WHATSAPP_ACCESS_TOKEN en .env.local o --token=...');
    console.error('   Obtén uno nuevo en: Meta Developers → WhatsApp → API Setup');
    process.exit(1);
  }

  console.log('🔍 Descubriendo configuración de Meta WhatsApp...\n');
  const discovery = await discoverMetaWhatsAppConfig(env.WHATSAPP_ACCESS_TOKEN);

  if (discovery.userName) {
    console.log(`✅ Cuenta: ${discovery.userName} (${discovery.userId})`);
  }

  if (discovery.phoneNumberId) {
    env.WHATSAPP_PHONE_NUMBER_ID = discovery.phoneNumberId;
    console.log(`✅ Phone Number ID: ${discovery.phoneNumberId}`);
    console.log(`   Número: ${discovery.displayPhoneNumber ?? '—'}`);
    console.log(`   Nombre: ${discovery.verifiedName ?? '—'}`);
  } else if (env.WHATSAPP_PHONE_NUMBER_ID) {
    console.log(`ℹ️  Usando Phone Number ID manual: ${env.WHATSAPP_PHONE_NUMBER_ID}`);
  }

  if (discovery.wabaId) {
    env.WHATSAPP_WABA_ID = discovery.wabaId;
    console.log(`✅ WABA ID: ${discovery.wabaId}`);
  }

  if (discovery.errors.length) {
    console.log('\n⚠️  Avisos:');
    discovery.errors.forEach((e) => console.log(`   - ${e}`));
  }

  if (!env.WHATSAPP_WEBHOOK_VERIFY_TOKEN) {
    env.WHATSAPP_WEBHOOK_VERIFY_TOKEN = randomBytes(16).toString('hex');
  }

  saveEnvFile(env);
  console.log(`\n✅ Guardado en ${envPath}`);
  console.log('\n📋 Siguiente paso — Webhook en Meta Developer Console:');
  console.log(`   URL: ${env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'}/api/webhooks/whatsapp`);
  console.log(`   Verify token: ${env.WHATSAPP_WEBHOOK_VERIFY_TOKEN}`);
  console.log('   Campos: messages');
  console.log('\n   Para desarrollo local usa ngrok: ngrok http 3000');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
