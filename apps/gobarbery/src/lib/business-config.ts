import { BRAND_COPY } from './brand-copy';

/**
 * Configuración white-label del negocio.
 * Al vender el proyecto, el cliente solo cambia estas variables en .env
 */
export function getBusinessConfig() {
  const name = process.env.NEXT_PUBLIC_BUSINESS_NAME ?? 'GoBarbery';
  const tagline = process.env.NEXT_PUBLIC_BUSINESS_TAGLINE ?? BRAND_COPY.taglineShort;
  const description = BRAND_COPY.mission;
  const demoMode = process.env.WHATSAPP_DEMO_MODE === 'true';

  return {
    name,
    tagline,
    description,
    copy: BRAND_COPY,
    demoMode,
    demoTestRecipient: process.env.WHATSAPP_DEMO_TEST_RECIPIENT ?? '+573156841671',
    appUrl: process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
    whatsapp: {
      /** Producción — número del cliente */
      phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID ?? '',
      wabaId: process.env.WHATSAPP_WABA_ID ?? '',
      /** Demo — número de prueba Meta (no tocar al vender, solo desactivar DEMO_MODE) */
      demoPhoneNumberId:
        process.env.WHATSAPP_DEMO_PHONE_NUMBER_ID ?? '1187970037726298',
      demoWabaId: process.env.WHATSAPP_DEMO_WABA_ID ?? '1467152964629960',
      templateHelloWorld: process.env.WHATSAPP_TEMPLATE_HELLO_WORLD ?? 'hello_world',
      templateConfirm: process.env.WHATSAPP_TEMPLATE_CONFIRM ?? '',
      templateCancel: process.env.WHATSAPP_TEMPLATE_CANCEL ?? '',
      templateReminder24h: process.env.WHATSAPP_TEMPLATE_REMINDER_24H ?? '',
      templateReminder2h: process.env.WHATSAPP_TEMPLATE_REMINDER_2H ?? '',
    },
  };
}

/** Phone Number ID activo según modo demo o producción */
export function getActiveWhatsAppPhoneNumberId(): string {
  const cfg = getBusinessConfig();
  return cfg.demoMode ? cfg.whatsapp.demoPhoneNumberId : cfg.whatsapp.phoneNumberId;
}

export function getBusinessName(): string {
  return getBusinessConfig().name;
}
