'use client';

import { AdminHeader } from '@/components/admin/AdminHeader';
import { formatCurrency } from '@/lib/utils';
import { trpc } from '@/lib/trpc/client';

export default function InsightsAdminPage() {
  const { data: forecast, isLoading } = trpc.dashboard.weeklyForecast.useQuery();
  const { data: alerts } = trpc.experience.lowSatisfactionAlerts.useQuery();

  return (
    <div>
      <AdminHeader
        title="Insights y retención"
        description="Previsión semanal, churn 45 días y alertas de satisfacción"
      />
      {isLoading && <p className="text-muted text-sm">Calculando…</p>}
      {forecast && (
        <>
          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            <div className="card-elegant p-6">
              <p className="text-muted text-xs uppercase tracking-widest">Citas próx. 7 días</p>
              <p className="font-heading mt-2 text-3xl text-foreground">
                {forecast.appointmentCount}
              </p>
            </div>
            <div className="card-elegant p-6">
              <p className="text-muted text-xs uppercase tracking-widest">Ingreso proyectado</p>
              <p className="font-heading mt-2 text-3xl text-foreground">
                {formatCurrency(forecast.projectedRevenueCents, 'es-CO', 'COP')}
              </p>
            </div>
            <div className="card-elegant p-6">
              <p className="text-muted text-xs uppercase tracking-widest">Comisiones est.</p>
              <p className="font-heading mt-2 text-3xl text-gold-light">
                {formatCurrency(forecast.projectedCommissionCents, 'es-CO', 'COP')}
              </p>
            </div>
          </div>

          <section className="mb-10">
            <h2 className="font-heading mb-4 text-xl text-foreground">
              Clientes inactivos (+45 días)
            </h2>
            <div className="space-y-2">
              {forecast.inactiveClients.map((c) => (
                <div
                  key={c.id}
                  className="flex flex-wrap justify-between gap-2 border border-border bg-surface-raised px-4 py-3 text-sm"
                >
                  <span className="text-foreground">
                    {c.name} · {c.phone}
                  </span>
                  <span className="text-muted">
                    {c.daysSinceVisit != null ? `${c.daysSinceVisit} días` : 'Sin registro'} ·{' '}
                    {c.loyaltyRank}
                  </span>
                </div>
              ))}
              {!forecast.inactiveClients.length && (
                <p className="text-muted text-sm">No hay clientes en riesgo de churn ahora.</p>
              )}
            </div>
          </section>
        </>
      )}

      {alerts && alerts.length > 0 && (
        <section>
          <h2 className="font-heading mb-4 text-xl text-foreground">
            Alertas satisfacción (&lt; 4 estrellas)
          </h2>
          <div className="space-y-2">
            {alerts.map((a) => (
              <div
                key={a.id}
                className="border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-foreground"
              >
                Cita {a.appointmentId.slice(0, 8)}… · Calificación: {a.rating}/5
                {a.comment && <span className="text-muted"> — {a.comment}</span>}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
