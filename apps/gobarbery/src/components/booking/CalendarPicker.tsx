'use client';

import { useMemo, useState } from 'react';
import { useBookingStore } from '@/stores/booking-store';
import { cn } from '@/lib/utils';

function toDateString(d: Date) {
  return d.toISOString().slice(0, 10);
}

export function CalendarPicker() {
  const { date, setSchedule, scheduledAt } = useBookingStore();
  const [viewMonth, setViewMonth] = useState(() => new Date());

  const days = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const first = new Date(year, month, 1);
    const last = new Date(year, month + 1, 0);
    const result: Date[] = [];
    for (let d = 1; d <= last.getDate(); d++) {
      const day = new Date(year, month, d);
      if (day >= new Date(new Date().setHours(0, 0, 0, 0))) {
        result.push(day);
      }
    }
    return result;
  }, [viewMonth]);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1))}
          className="text-muted hover:text-gold"
        >
          ←
        </button>
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          {viewMonth.toLocaleDateString('es-CO', { month: 'long', year: 'numeric' })}
        </p>
        <button
          type="button"
          onClick={() => setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1))}
          className="text-muted hover:text-gold"
        >
          →
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const ds = toDateString(day);
          const isSelected = date === ds;
          const isSunday = day.getDay() === 0;
          return (
            <button
              key={ds}
              type="button"
              disabled={isSunday}
              onClick={() => setSchedule(ds, scheduledAt ?? '')}
              className={cn(
                'aspect-square border text-sm transition-colors',
                isSunday && 'opacity-30 cursor-not-allowed',
                isSelected
                  ? 'border-gold bg-gold/10 text-gold'
                  : 'border-border hover:border-gold',
              )}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
