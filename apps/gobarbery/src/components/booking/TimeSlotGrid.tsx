'use client';

import { useMemo } from 'react';
import { WaitlistJoin } from '@/components/booking/WaitlistJoin';
import { getHolidayMap, isSunday } from '@/lib/colombia-holidays';
import { getPrototypeSlots } from '@/lib/prototype-agenda';
import { useBookingStore } from '@/stores/booking-store';
import { cn } from '@/lib/utils';

function groupByPeriod(slots: { iso: string; label: string; available: boolean }[]) {
  const morning = slots.filter((s) => {
    const h = Number(s.label.slice(0, 2));
    return h < 13;
  });
  const afternoon = slots.filter((s) => {
    const h = Number(s.label.slice(0, 2));
    return h >= 13 && h < 19;
  });
  const evening = slots.filter((s) => {
    const h = Number(s.label.slice(0, 2));
    return h >= 19;
  });

  return [
    { id: 'morning', title: 'Mañana', slots: morning },
    { id: 'afternoon', title: 'Tarde', slots: afternoon },
    { id: 'evening', title: 'Noche', slots: evening },
  ] as const;
}

export function TimeSlotGrid() {
  const barberId = useBookingStore((s) => s.barberId);
  const barberName = useBookingStore((s) => s.barberName);
  const serviceDuration = useBookingStore((s) => s.serviceDuration);
  const date = useBookingStore((s) => s.date);
  const scheduledAt = useBookingStore((s) => s.scheduledAt);
  const setSchedule = useBookingStore((s) => s.setSchedule);

  const holidayMap = useMemo(() => {
    if (!date) return new Map<string, string>();
    const year = Number(date.slice(0, 4));
    return getHolidayMap([year]);
  }, [date]);

  const holidayName = date ? holidayMap.get(date) : undefined;
  const sunday = date ? isSunday(new Date(`${date}T12:00:00`)) : false;

  const displaySlots = useMemo(() => {
    if (!date || holidayName || sunday) return [];
    return getPrototypeSlots({
      dateKey: date,
      barberId,
      serviceDurationMinutes: serviceDuration,
    });
  }, [date, holidayName, sunday, barberId, serviceDuration]);

  const groups = useMemo(() => groupByPeriod(displaySlots), [displaySlots]);
  const freeCount = displaySlots.filter((s) => s.available).length;

  if (!date) {
    return (
      <section className="flex h-full min-h-[280px] items-center justify-center border border-dashed border-border px-5 py-10 text-center">
        <div>
          <p className="font-heading text-base text-foreground">Elige una fecha</p>
          <p className="mt-2 text-sm text-muted">
            Selecciona un día hábil en el calendario para ver la agenda.
          </p>
        </div>
      </section>
    );
  }

  if (holidayName || sunday) {
    return (
      <section className="border border-[#5c4a2a]/70 bg-[#2a2214]/80 p-5">
        <p className="ui-label text-[#e8c97a]/80">Horarios</p>
        <h2 className="mt-1 font-heading text-lg text-[#e8c97a]">Día no laborable</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#e8c97a]/75">
          {holidayName
            ? `${holidayName}. La barbería permanece cerrada por festivo nacional.`
            : 'Domingo. La barbería permanece cerrada.'}
        </p>
      </section>
    );
  }

  if (!displaySlots.length || freeCount === 0) {
    return (
      <section className="border border-red-500/40 bg-red-500/10 p-5">
        <p className="ui-label text-red-300/80">Horarios</p>
        <h2 className="mt-1 font-heading text-lg text-red-200">Sin agenda</h2>
        <p className="mt-3 text-sm text-red-200/80">
          Este día ya no tiene cupos disponibles
          {barberName ? ` con ${barberName}` : ''}.
        </p>
        <WaitlistJoin />
      </section>
    );
  }

  return (
    <section className="border border-border bg-surface-raised/80 p-4 sm:p-5">
      <div className="mb-4">
        <p className="ui-label text-muted">Horarios</p>
        <h2 className="mt-1 font-heading text-lg text-foreground">
          {new Date(`${date}T12:00:00`).toLocaleDateString('es-CO', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
          })}
        </h2>
        <p className="mt-1 text-xs text-muted">
          {barberName ? `${barberName} · ` : ''}
          {freeCount} {freeCount === 1 ? 'cupo libre' : 'cupos libres'}
        </p>
      </div>

      <div className="space-y-5">
        {groups.map((group) =>
          group.slots.length ? (
            <div key={group.id}>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted">
                {group.title}
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {group.slots.map((slot) => {
                  const selected = scheduledAt === slot.iso;
                  const disabled = !slot.available;

                  return (
                    <button
                      key={slot.iso}
                      type="button"
                      disabled={disabled}
                      onClick={() => setSchedule(date, slot.iso)}
                      className={cn(
                        'min-h-11 cursor-pointer border px-2 py-2.5 font-mono text-sm transition-colors duration-150',
                        disabled && 'cursor-not-allowed border-border/60 text-muted/50 line-through',
                        !disabled &&
                          !selected &&
                          'border-border text-copy active:bg-white/[0.06] hover:border-white/40 hover:bg-white/[0.04]',
                        selected &&
                          'border-white bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.12)]',
                      )}
                      aria-pressed={selected}
                      title={disabled ? 'Cupo ocupado' : `Reservar ${slot.label}`}
                    >
                      {slot.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null,
        )}
      </div>

      <p className="mt-5 border-t border-border pt-4 text-[11px] leading-relaxed text-muted">
        Los horarios tachados ya están tomados. Elige un cupo libre para continuar.
      </p>
    </section>
  );
}
