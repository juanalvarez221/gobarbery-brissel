import { getBusinessConfig, getBusinessName } from '@/lib/business-config';
import { buildDemoConfirmationMessage } from './whatsapp-templates';
import {
  getActivePhoneInfo,
  isWhatsAppConfigured,
  sendWhatsAppMessage,
  sendWhatsAppTemplate,
} from './whatsapp.service';

export type DemoSendResult = {
  ok: boolean;
  simulated: boolean;
  steps: Array<{ step: string; ok: boolean; messageId?: string; error?: string; preview?: string }>;
  recipient: string;
  demoMode: boolean;
  businessName: string;
  metaSetupRequired?: string;
};

/**
 * Demo completo para mostrar al cliente comprador:
 * 1. Plantilla hello_world (abre ventana 24h en número de prueba Meta)
 * 2. Mensaje de confirmación de cita simulada con marca GoBarbery
 */
export async function runWhatsAppDemo(
  recipientPhone = getBusinessConfig().demoTestRecipient,
  clientName = 'Cliente Demo',
): Promise<DemoSendResult> {
  const cfg = getBusinessConfig();
  const steps: DemoSendResult['steps'] = [];

  if (!isWhatsAppConfigured()) {
    return {
      ok: false,
      simulated: false,
      steps: [{ step: 'config', ok: false, error: 'WhatsApp no configurado' }],
      recipient: recipientPhone,
      demoMode: cfg.demoMode,
      businessName: getBusinessName(),
    };
  }

  const phoneInfo = getActivePhoneInfo();
  let simulated = false;
  const demoBody = buildDemoConfirmationMessage(clientName);

  // Paso 1: plantilla Meta (requerida para primer contacto en demo)
  if (cfg.demoMode) {
    try {
      const hello = await sendWhatsAppTemplate(
        recipientPhone,
        cfg.whatsapp.templateHelloWorld,
        [],
        'en_US',
      );
      steps.push({
        step: 'hello_world (apertura ventana 24h)',
        ok: !!hello,
        messageId: hello?.messageId,
      });
    } catch (e) {
      const msg = (e as Error).message;
      const needsAllowList = msg.includes('131030') || msg.includes('allowed list');
      steps.push({
        step: 'hello_world',
        ok: false,
        error: msg,
      });
      if (needsAllowList) {
        simulated = true;
      }
    }
  }

  // Paso 2: confirmación de cita simulada
  try {
    const confirm = await sendWhatsAppMessage(recipientPhone, demoBody);
    steps.push({
      step: `confirmación ${getBusinessName()}`,
      ok: !!confirm,
      messageId: confirm?.messageId,
      preview: demoBody,
    });
  } catch (e) {
    const msg = (e as Error).message;
    const needsAllowList = msg.includes('131030') || msg.includes('allowed list');
    if (needsAllowList || simulated) {
      simulated = true;
      steps.push({
        step: `confirmación ${getBusinessName()} (simulado)`,
        ok: true,
        preview: demoBody,
        error: 'Envío real pendiente — agrega tu número en Meta (ver /demo)',
      });
    } else {
      steps.push({
        step: 'confirmación',
        ok: false,
        error: msg,
        preview: demoBody,
      });
    }
  }

  const ok = steps.some((s) => s.ok);

  return {
    ok,
    simulated,
    steps,
    recipient: recipientPhone,
    demoMode: phoneInfo.demoMode,
    businessName: getBusinessName(),
    metaSetupRequired: simulated
      ? 'Agrega +573156841671 en Meta → WhatsApp → API Setup → campo "To" → Manage phone number list'
      : undefined,
  };
}
