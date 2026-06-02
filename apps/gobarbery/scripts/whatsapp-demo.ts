import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';
import { runWhatsAppDemo } from '../src/server/services/demo.service';

function loadEnvLocal() {
  const envPath = resolve(__dirname, '../.env.local');
  if (!existsSync(envPath)) return;
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    process.env[trimmed.slice(0, eq)] = trimmed.slice(eq + 1);
  }
}

async function main() {
  loadEnvLocal();

  const phone = process.argv.find((a) => a.startsWith('--phone='))?.replace('--phone=', '');
  const name = process.argv.find((a) => a.startsWith('--name='))?.replace('--name=', '') ?? 'Juan';

  console.log('📱 Enviando demo WhatsApp...\n');
  const result = await runWhatsAppDemo(phone, name);

  console.log(`Negocio: ${result.businessName}`);
  console.log(`Destino: ${result.recipient}`);
  console.log(`Modo demo: ${result.demoMode ? 'SÍ' : 'NO'}\n`);

  for (const step of result.steps) {
    const icon = step.ok ? '✅' : '❌';
    console.log(`${icon} ${step.step}`);
    if (step.messageId) console.log(`   ID: ${step.messageId}`);
    if (step.error) console.log(`   Error: ${step.error}`);
  }

  console.log(result.ok ? '\n✅ Demo enviado' : '\n⚠️  Revisa errores arriba');
  if (result.simulated) {
    console.log('\n📋 Preview — agrega +573156841671 en Meta API Setup → To → Manage phone number list');
  }
  if (!result.ok && !result.simulated) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
