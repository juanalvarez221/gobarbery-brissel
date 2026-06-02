'use client';

import { formatCurrency } from '@/lib/utils';
import { useBookingStore } from '@/stores/booking-store';

export function BookingSummary() {
  const store = useBookingStore();
  const total = store.totalCents();

  return (
    <aside className="card-elegant sticky top-28 p-6">
      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-gold-light">
        Resumen
      </p>
      <dl className="space-y-3 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Servicio</dt>
          <dd className="text-right">{store.serviceName ?? '—'}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Barbero</dt>
          <dd className="text-right">{store.barberName ?? '—'}</dd>
        </div>
        {store.crossSellProductName && (
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Extra</dt>
            <dd className="text-right">{store.crossSellProductName}</dd>
          </div>
        )}
        {store.drinkProductName && (
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Bebida</dt>
            <dd className="text-right">{store.drinkProductName}</dd>
          </div>
        )}
        {store.silentMode && (
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Modo</dt>
            <dd className="text-right text-gold-light">Silencio</dd>
          </div>
        )}
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Fecha</dt>
          <dd className="text-right">
            {store.scheduledAt
              ? new Date(store.scheduledAt).toLocaleString('es-CO', {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })
              : '—'}
          </dd>
        </div>
        <div className="flex justify-between border-t border-border pt-3">
          <dt className="text-muted">Total estimado</dt>
          <dd className="font-mono text-foreground">
            {total > 0 ? formatCurrency(total, 'es-CO', 'COP') : '—'}
          </dd>
        </div>
      </dl>
    </aside>
  );
}
