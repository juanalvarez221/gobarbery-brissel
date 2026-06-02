'use client';

import { AdminHeader } from '@/components/admin/AdminHeader';
import { formatCurrency } from '@/lib/utils';
import { trpc } from '@/lib/trpc/client';

export default function FinanzasAdminPage() {
  const { data, isLoading } = trpc.modules.financeCommissions.useQuery({});

  return (
    <div>
      <AdminHeader
        title="Finanzas y comisiones"
        description="Ingresos por servicios, comisiones por barbero y ticket promedio"
      />
      {isLoading && <p className="text-muted text-sm">Calculando…</p>}
      {data && (
        <>
          <div className="mb-8 grid gap-4 sm:grid-cols-2">
            <div className="card-elegant p-6">
              <p className="text-muted text-xs uppercase tracking-widest">Ingresos período</p>
              <p className="font-heading mt-2 text-3xl text-foreground">
                {formatCurrency(data.totalRevenueCents, 'es-CO', 'COP')}
              </p>
            </div>
            <div className="card-elegant p-6">
              <p className="text-muted text-xs uppercase tracking-widest">Comisiones estimadas</p>
              <p className="font-heading mt-2 text-3xl text-gold-light">
                {formatCurrency(data.totalCommissionCents, 'es-CO', 'COP')}
              </p>
            </div>
          </div>
          <div className="space-y-3">
            {data.barbers.map((barber) => (
              <div
                key={barber.barberName}
                className="flex flex-wrap justify-between gap-4 border border-border bg-surface-raised p-4"
              >
                <div>
                  <p className="text-foreground font-medium">{barber.barberName}</p>
                  <p className="text-muted text-sm">{barber.appointments} citas</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-foreground">
                    {formatCurrency(barber.revenueCents, 'es-CO', 'COP')}
                  </p>
                  <p className="text-gold-light text-xs">
                    Comisión: {formatCurrency(barber.commissionCents, 'es-CO', 'COP')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
