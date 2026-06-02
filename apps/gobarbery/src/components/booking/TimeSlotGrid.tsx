'use client';

import { WaitlistJoin } from '@/components/booking/WaitlistJoin';
import { trpc } from '@/lib/trpc/client';
import { useBookingStore } from '@/stores/booking-store';
import { cn } from '@/lib/utils';

export function TimeSlotGrid() {
  const { barberId, serviceId, date, scheduledAt, setSchedule } = useBookingStore();

  const { data: slots, isLoading } = trpc.appointments.getAvailableSlots.useQuery(
    { barberId: barberId!, serviceId: serviceId!, date: date! },
    { enabled: !!(barberId && serviceId && date) },
  );

  if (!date) {
    return <p className="text-muted text-sm">Selecciona una fecha primero.</p>;
  }

  if (isLoading) return <p className="text-muted text-sm">Cargando horarios...</p>;

  if (!slots?.length) {
    return (
      <div>
        <p className="text-muted text-sm">No hay horarios disponibles este día.</p>
        <WaitlistJoin />
      </div>
    );
  }

  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-muted mb-4">Horarios</p>
      <div className="grid grid-cols-3 gap-2 max-h-64 overflow-y-auto">
        {slots.map((slot) => {
          const time = new Date(slot).toLocaleTimeString('es-CO', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          });
          const isSelected = scheduledAt === slot;
          return (
            <button
              key={slot}
              type="button"
              onClick={() => setSchedule(date, slot)}
              className={cn(
                'border py-2 font-mono text-sm transition-colors',
                isSelected
                  ? 'border-gold bg-gold/10 text-gold'
                  : 'border-border hover:border-gold',
              )}
            >
              {time}
            </button>
          );
        })}
      </div>
    </div>
  );
}
