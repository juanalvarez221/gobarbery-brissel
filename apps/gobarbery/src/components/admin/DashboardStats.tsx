'use client';

import Link from 'next/link';
import { trpc } from '@/lib/trpc/client';
import { formatCurrency } from '@/lib/utils';

function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string | number;
  hint?: string;
}) {
  return (
    <div className="border border-border bg-background/50 p-6 transition-colors hover:border-gold/30">
      <p className="text-muted text-xs uppercase tracking-widest">{label}</p>
      <p className="font-mono text-gold mt-3 text-3xl">{value}</p>
      {hint && <p className="text-muted mt-2 text-xs">{hint}</p>}
    </div>
  );
}

export function DashboardStats() {
  const { data, isLoading, error } = trpc.dashboard.stats.useQuery(undefined, {
    refetchInterval: 60_000,
  });

  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="border border-border p-6 animate-pulse">
            <div className="bg-border/50 mb-3 h-3 w-24 rounded" />
            <div className="bg-border/50 h-8 w-16 rounded" />
          </div>
        ))}
      </div>
    );
  }

  if (error || !data) {
    return (
      <p className="text-red-400 text-sm">No se pudieron cargar las métricas del dashboard.</p>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Citas hoy" value={data.appointmentsToday} />
        <StatCard label="Esta semana" value={data.appointmentsThisWeek} />
        <StatCard
          label="Ingresos semana"
          value={formatCurrency(data.revenueThisWeekCents)}
          hint="Citas confirmadas y completadas"
        />
        <StatCard label="Pendientes" value={data.pendingCount} />
      </div>

      <div className="border border-border">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="font-heading text-lg">Agenda de hoy</h2>
          <Link href="/admin/citas" className="text-gold text-xs uppercase tracking-widest hover:underline">
            Ver todas
          </Link>
        </div>
        {data.upcomingToday.length === 0 ? (
          <p className="text-muted px-6 py-8 text-sm">No hay citas programadas para hoy.</p>
        ) : (
          <div className="divide-y divide-border/50">
            {data.upcomingToday.map((row) => (
              <div
                key={row.id}
                className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-mono text-sm">
                    {new Date(row.scheduledAt).toLocaleTimeString('es-CO', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                  <p className="text-sm">
                    {row.clientName} · {row.serviceName}
                  </p>
                  <p className="text-muted text-xs">{row.barberName}</p>
                </div>
                <span className="text-muted w-fit rounded border border-border px-2 py-0.5 text-xs capitalize">
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
