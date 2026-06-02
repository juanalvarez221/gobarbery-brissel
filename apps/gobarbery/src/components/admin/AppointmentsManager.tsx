'use client';

import { trpc } from '@/lib/trpc/client';
import { formatCurrency } from '@/lib/utils';

const statusOptions = [
  'pending',
  'confirmed',
  'completed',
  'cancelled',
  'no_show',
  'rescheduled',
] as const;

export function AppointmentsManager() {
  const utils = trpc.useUtils();
  const { data: rows, isLoading } = trpc.appointments.adminList.useQuery({ limit: 100 });
  const updateStatus = trpc.appointments.updateStatus.useMutation({
    onSuccess: () => utils.appointments.adminList.invalidate(),
  });

  if (isLoading) {
    return <p className="text-muted text-sm">Cargando citas...</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-muted">
            <th className="py-3 pr-4">Fecha</th>
            <th className="py-3 pr-4">Cliente</th>
            <th className="py-3 pr-4">Servicio</th>
            <th className="py-3 pr-4">Barbero</th>
            <th className="py-3 pr-4">Valor</th>
            <th className="py-3">Estado</th>
          </tr>
        </thead>
        <tbody>
          {rows?.map((row) => (
            <tr key={row.id} className="border-b border-border/50">
              <td className="py-3 pr-4 font-mono whitespace-nowrap">
                {new Date(row.scheduledAt).toLocaleString('es-CO')}
              </td>
              <td className="py-3 pr-4">
                {row.clientName}
                <br />
                <span className="text-muted text-xs">{row.clientPhone}</span>
              </td>
              <td className="py-3 pr-4">{row.serviceName}</td>
              <td className="py-3 pr-4">{row.barberName}</td>
              <td className="py-3 pr-4 font-mono">
                {row.servicePrice ? formatCurrency(row.servicePrice) : '—'}
              </td>
              <td className="py-3">
                <select
                  value={row.status ?? 'pending'}
                  disabled={updateStatus.isPending}
                  onChange={(e) =>
                    updateStatus.mutate({
                      id: row.id,
                      status: e.target.value as (typeof statusOptions)[number],
                    })
                  }
                  className="border border-border bg-transparent px-2 py-1 text-xs capitalize outline-none focus:border-gold"
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!rows?.length && <p className="text-muted py-8">No hay citas registradas aún.</p>}
    </div>
  );
}
