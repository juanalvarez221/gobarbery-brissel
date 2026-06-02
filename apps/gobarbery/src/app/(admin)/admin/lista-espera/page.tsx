'use client';

import { AdminHeader } from '@/components/admin/AdminHeader';
import { GoldButton } from '@/components/shared/GoldButton';
import { trpc } from '@/lib/trpc/client';

export default function ListaEsperaAdminPage() {
  const { data, refetch, isLoading } = trpc.waitlist.adminList.useQuery({ limit: 50 });
  const processExpired = trpc.waitlist.processExpired.useMutation({
    onSuccess: () => refetch(),
  });

  return (
    <div>
      <AdminHeader
        title="Lista de espera"
        description="Match dinámico por duración de servicio y prioridad por fidelidad"
      />
      <div className="mb-6">
        <GoldButton
          type="button"
          className="px-4 py-2 text-[10px]"
          disabled={processExpired.isPending}
          onClick={() => processExpired.mutate()}
        >
          Procesar ofertas expiradas
        </GoldButton>
      </div>
      {isLoading && <p className="text-muted text-sm">Cargando…</p>}
      <div className="space-y-3">
        {data?.map((entry) => (
          <div
            key={entry.id}
            className="flex flex-wrap items-center justify-between gap-4 border border-border bg-surface-raised p-4"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                {entry.preferredDate} · {entry.requiredMinutes} min
              </p>
              <p className="text-foreground mt-1 text-sm">
                Prioridad: <span className="text-gold-light">{entry.priorityScore}</span> · Estado:{' '}
                {entry.status}
              </p>
            </div>
          </div>
        ))}
        {!isLoading && !data?.length && (
          <p className="text-muted text-sm">No hay entradas activas en lista de espera.</p>
        )}
      </div>
    </div>
  );
}
