import { WhatsAppSetupPanel } from '@/components/admin/WhatsAppSetupPanel';

export const metadata = { title: 'Configurar WhatsApp' };

/** Setup público solo en desarrollo — facilita la conexión inicial con Meta */
export default function SetupWhatsAppPage() {
  if (process.env.NODE_ENV === 'production') {
    return (
      <p className="p-12 text-center text-muted">
        Usa el panel admin en /admin/whatsapp
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-background px-6 py-12">
      <WhatsAppSetupPanel />
    </div>
  );
}
