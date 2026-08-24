'use client';

import { cn } from '@/lib/utils';
import { useBookingStore } from '@/stores/booking-store';

const MUSIC_OPTIONS = [
  'Jazz suave',
  'Lo-fi',
  'Rock clásico',
  'Latín lounge',
  'Sin música',
] as const;

const HAIR_WASH_LABEL = 'Lavado de cabello';

export function PremiumRitualBuilder() {
  const store = useBookingStore();
  const hairWash = store.preferredTowel === HAIR_WASH_LABEL;

  return (
    <section className="space-y-5">
      <div>
        <p className="ui-label text-muted">Extras de la visita</p>
        <h2 className="mt-2 font-heading text-xl text-foreground">Detalles opcionales</h2>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
          Solo si lo deseas. Nada obligatorio.
        </p>
      </div>

      <div className="divide-y divide-border/70 border border-border/80">
        <label className="flex cursor-pointer items-start gap-3 px-4 py-4 transition-colors hover:bg-white/[0.02]">
          <input
            type="checkbox"
            checked={store.silentMode ?? false}
            onChange={(e) => {
              store.setSilentMode(e.target.checked);
              store.setPreferences({
                preferredTalk: e.target.checked ? 'Cita silenciosa' : undefined,
              });
            }}
            className="mt-1 accent-white"
          />
          <span>
            <span className="block text-sm text-foreground">Cita silenciosa</span>
            <span className="mt-1 block text-xs leading-relaxed text-muted">
              Consulta breve y luego enfoque en el corte, sin charla casual.
            </span>
          </span>
        </label>

        <div className="px-4 py-4">
          <p className="text-sm text-foreground">Música preferida</p>
          <p className="mt-1 text-xs text-muted">Ambiente de fondo, a volumen bajo.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {MUSIC_OPTIONS.map((option) => {
              const active = store.preferredMusic === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() =>
                    store.setPreferences({
                      preferredMusic: active ? undefined : option,
                    })
                  }
                  className={cn(
                    'min-h-11 cursor-pointer border px-3 py-2 text-xs transition-colors duration-150',
                    active
                      ? 'border-white/50 bg-white/[0.06] text-foreground'
                      : 'border-border text-muted hover:border-white/25 hover:text-foreground',
                  )}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <label className="flex cursor-pointer items-start gap-3 px-4 py-4 transition-colors hover:bg-white/[0.02]">
          <input
            type="checkbox"
            checked={hairWash}
            onChange={(e) =>
              store.setPreferences({
                preferredTowel: e.target.checked ? HAIR_WASH_LABEL : undefined,
              })
            }
            className="mt-1 accent-white"
          />
          <span>
            <span className="block text-sm text-foreground">Lavado de cabello</span>
            <span className="mt-1 block text-xs leading-relaxed text-muted">
              Incluye lavado previo al servicio, si el profesional lo recomienda.
            </span>
          </span>
        </label>
      </div>
    </section>
  );
}
