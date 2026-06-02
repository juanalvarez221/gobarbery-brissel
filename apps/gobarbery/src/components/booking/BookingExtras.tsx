'use client';

import { useEffect, useState } from 'react';
import { CrossSellModal } from '@/components/booking/CrossSellModal';
import { trpc } from '@/lib/trpc/client';
import { formatCurrency } from '@/lib/utils';
import { useBookingStore } from '@/stores/booking-store';
import { cn } from '@/lib/utils';

export function BookingExtras() {
  const store = useBookingStore();
  const [showCrossSell, setShowCrossSell] = useState(false);
  const [crossSellDismissed, setCrossSellDismissed] = useState(false);

  const { data: drinks } = trpc.sales.drinks.useQuery();
  const { data: crossSell } = trpc.sales.crossSellOffer.useQuery(
    { serviceId: store.serviceId! },
    { enabled: !!store.serviceId },
  );

  useEffect(() => {
    if (crossSell && !crossSellDismissed && !store.crossSellProductId) {
      setShowCrossSell(true);
    }
  }, [crossSell, crossSellDismissed, store.crossSellProductId]);

  return (
    <div className="space-y-6">
      {showCrossSell && crossSell && (
        <CrossSellModal
          offer={crossSell}
          onAccept={() => {
            store.setCrossSell({
              id: crossSell.product.id,
              name: crossSell.product.name,
              price: crossSell.exclusivePriceCents,
            });
            setShowCrossSell(false);
          }}
          onDecline={() => {
            setCrossSellDismissed(true);
            setShowCrossSell(false);
          }}
        />
      )}

      <div className="border border-border bg-surface-raised p-5">
        <p className="ui-label">Bebida de la nevera</p>
        <p className="text-muted mt-2 text-sm">
          Pre-pide tu bebida y el barbero la tendrá lista al sentarte.
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {drinks?.map((drink) => {
            const selected = store.drinkProductId === drink.id;
            return (
              <button
                key={drink.id}
                type="button"
                onClick={() =>
                  store.setDrink(
                    selected
                      ? undefined
                      : { id: drink.id, name: drink.name, price: drink.priceCents },
                  )
                }
                className={cn(
                  'border px-3 py-2 text-left text-sm transition-colors',
                  selected
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border text-muted hover:border-foreground/40',
                )}
              >
                <span className="block text-foreground">{drink.name}</span>
                <span className="font-mono text-xs">
                  {formatCurrency(drink.priceCents, 'es-CO', 'COP')}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <label className="flex cursor-pointer items-start gap-3 border border-border bg-carbon p-4">
        <input
          type="checkbox"
          checked={store.silentMode ?? false}
          onChange={(e) => store.setSilentMode(e.target.checked)}
          className="mt-1 accent-[#C9A227]"
        />
        <div>
          <p className="text-foreground text-sm font-medium">Cita en silencio</p>
          <p className="text-muted mt-1 text-xs leading-relaxed">
            El barbero recibirá la alerta antes de tu llegada. Ideal si prefieres relajarte sin
            conversación.
          </p>
        </div>
      </label>

      <div className="border border-border bg-surface-raised p-5">
        <p className="ui-label">Preferencias de ambiente</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <input
            placeholder="Música (ej. Rock)"
            value={store.preferredMusic ?? ''}
            onChange={(e) => store.setPreferences({ preferredMusic: e.target.value })}
            className="ui-input"
          />
          <input
            placeholder="Equipo de fútbol"
            value={store.preferredFootballTeam ?? ''}
            onChange={(e) => store.setPreferences({ preferredFootballTeam: e.target.value })}
            className="ui-input"
          />
          <input
            placeholder="TV / programa"
            value={store.preferredTv ?? ''}
            onChange={(e) => store.setPreferences({ preferredTv: e.target.value })}
            className="ui-input"
          />
        </div>
      </div>
    </div>
  );
}
