'use client';

import { useState } from 'react';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { GoldButton } from '@/components/shared/GoldButton';
import { trpc } from '@/lib/trpc/client';

export default function CumpleanosAdminPage() {
  const [appointmentId, setAppointmentId] = useState('');
  const [upgradeName, setUpgradeName] = useState('Mascarilla negra');
  const [qrCode, setQrCode] = useState('');

  const start = trpc.modules.birthdayStartSession.useMutation();
  const upgrade = trpc.modules.birthdayApplyUpgrade.useMutation();
  const redeem = trpc.modules.birthdayRedeemDrink.useMutation();

  return (
    <div>
      <AdminHeader
        title="Cumpleaños inteligente"
        description="Solo clientes con 6+ visitas en 12 meses — upgrade en cabina, QR nevera y comodín de cancelación"
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-elegant space-y-4 p-6">
          <p className="font-heading text-lg text-foreground">Iniciar sesión cumpleaños</p>
          <input
            value={appointmentId}
            onChange={(e) => setAppointmentId(e.target.value)}
            placeholder="ID de cita (UUID)"
            className="w-full border border-border bg-carbon px-3 py-2 text-sm text-foreground"
          />
          <GoldButton
            type="button"
            className="px-4 py-2 text-[10px]"
            disabled={!appointmentId || start.isPending}
            onClick={() => start.mutate({ appointmentId })}
          >
            Activar beneficios
          </GoldButton>
          {start.data?.drinkQrCode && (
            <p className="font-mono text-xs text-gold-light">QR bebida: {start.data.drinkQrCode}</p>
          )}
        </div>
        <div className="card-elegant space-y-4 p-6">
          <p className="font-heading text-lg text-foreground">Upgrade en cabina</p>
          <input
            value={upgradeName}
            onChange={(e) => setUpgradeName(e.target.value)}
            className="w-full border border-border bg-carbon px-3 py-2 text-sm text-foreground"
          />
          <GoldButton
            type="button"
            variant="outline"
            className="px-4 py-2 text-[10px]"
            disabled={!appointmentId || upgrade.isPending}
            onClick={() => upgrade.mutate({ appointmentId, upgradeServiceName: upgradeName })}
          >
            Aplicar upgrade
          </GoldButton>
        </div>
        <div className="card-elegant space-y-4 p-6 lg:col-span-2">
          <p className="font-heading text-lg text-foreground">Canjear bebida (nevera)</p>
          <input
            value={qrCode}
            onChange={(e) => setQrCode(e.target.value)}
            placeholder="Código QR"
            className="w-full max-w-md border border-border bg-carbon px-3 py-2 text-sm text-foreground"
          />
          <GoldButton
            type="button"
            className="px-4 py-2 text-[10px]"
            disabled={!qrCode || redeem.isPending}
            onClick={() => redeem.mutate({ qrCode })}
          >
            Validar QR
          </GoldButton>
        </div>
      </div>
    </div>
  );
}
