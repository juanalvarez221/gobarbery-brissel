'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { getHolidayMap, isSunday, toDateKey } from '@/lib/colombia-holidays';
import { getDayAgendaStatus, startOfDay } from '@/lib/prototype-agenda';
import { useBookingStore } from '@/stores/booking-store';
import { cn } from '@/lib/utils';

const WEEKDAYS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'] as const;

function monthMatrix(viewMonth: Date): (Date | null)[] {
  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const first = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startOffset = (first.getDay() + 6) % 7;
  const cells: (Date | null)[] = Array.from({ length: startOffset }, () => null);

  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(new Date(year, month, day));
  }

  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function CalendarPicker() {
  const date = useBookingStore((s) => s.date);
  const barberId = useBookingStore((s) => s.barberId);
  const barberName = useBookingStore((s) => s.barberName);
  const setSchedule = useBookingStore((s) => s.setSchedule);
  const [viewMonth, setViewMonth] = useState(() => startOfDay());
  const [hoveredHoliday, setHoveredHoliday] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const today = useMemo(() => startOfDay(), []);
  const holidayMap = useMemo(() => {
    const y = viewMonth.getFullYear();
    return getHolidayMap([y - 1, y, y + 1]);
  }, [viewMonth]);

  const cells = useMemo(() => monthMatrix(viewMonth), [viewMonth]);

  const monthHolidays = useMemo(() => {
    const y = viewMonth.getFullYear();
    const m = viewMonth.getMonth();
    return [...holidayMap.entries()]
      .filter(([key]) => {
        const [yy, mm] = key.split('-').map(Number);
        return yy === y && mm === m + 1;
      })
      .map(([key, name]) => ({ key, name, day: Number(key.slice(8)) }))
      .sort((a, b) => a.day - b.day);
  }, [holidayMap, viewMonth]);

  const canGoPrevMonth = !(
    viewMonth.getFullYear() === today.getFullYear() && viewMonth.getMonth() === today.getMonth()
  );

  const selectedHoliday = date ? holidayMap.get(date) : null;

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  return (
    <section className="relative p-1 sm:p-2">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <p className="ui-label text-muted">Agenda</p>
          <h2 className="mt-1 font-heading text-lg text-foreground">
            {viewMonth.toLocaleDateString('es-CO', { month: 'long', year: 'numeric' })}
          </h2>
          {barberName && (
            <p className="mt-1 text-xs text-muted">Disponibilidad de {barberName}</p>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Mes anterior"
            disabled={!canGoPrevMonth}
            onClick={() =>
              setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1))
            }
            className="flex h-11 w-11 items-center justify-center text-muted transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Mes siguiente"
            onClick={() =>
              setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1))
            }
            className="flex h-11 w-11 items-center justify-center text-muted transition-colors hover:text-foreground"
          >
            →
          </button>
        </div>
      </div>

      <div className="mb-2 grid grid-cols-7">
        {WEEKDAYS.map((label) => (
          <div
            key={label}
            className="py-2 text-center font-mono text-[10px] uppercase tracking-widest text-muted"
          >
            {label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {cells.map((day, index) => {
          if (!day) {
            return <div key={`empty-${index}`} className="h-11 sm:h-12" />;
          }

          const key = toDateKey(day);
          const holiday = holidayMap.get(key);
          const past = day < today;
          const sunday = isSunday(day);
          const closed = Boolean(holiday) || sunday;
          const status = getDayAgendaStatus({ date: day, holidayMap, barberId });
          const fullyBooked = status === 'full';
          const selected = date === key;
          const isToday = key === toDateKey(today);

          return (
            <button
              key={key}
              type="button"
              disabled={past || closed}
              onClick={() => {
                if (fullyBooked) {
                  setNotice(
                    barberName
                      ? `No hay disponibilidad este día con ${barberName}.`
                      : 'No hay disponibilidad este día.',
                  );
                  return;
                }

                setSchedule(key, '');
                setHoveredHoliday(holiday ?? null);
                setNotice(null);
              }}
              onMouseEnter={() => setHoveredHoliday(holiday ?? null)}
              onMouseLeave={() => setHoveredHoliday(null)}
              title={
                holiday
                  ? `${holiday} · Cerrado`
                  : sunday
                    ? 'Domingo · Cerrado'
                    : past
                      ? 'Fecha pasada'
                      : fullyBooked
                        ? 'Sin disponibilidad'
                        : 'Seleccionar fecha'
              }
              className={cn(
                'relative flex h-11 items-center justify-center sm:h-12',
                'bg-transparent transition-colors duration-150',
                past && 'cursor-not-allowed opacity-30',
                closed && !past && 'cursor-not-allowed',
                !past && !closed && 'cursor-pointer',
              )}
            >
              <span
                className={cn(
                  'relative z-[1] flex h-9 w-9 items-center justify-center font-mono text-[13px] leading-none transition-colors duration-150',
                  // Festivo / domingo
                  closed && !past && 'text-[#e8c97a]',
                  // Sin agenda
                  fullyBooked && !past && !closed && 'text-red-400',
                  // Normal
                  !closed && !fullyBooked && !past && !selected && 'text-copy hover:text-foreground',
                  // Seleccionado: solo resalte del día
                  selected &&
                    !closed &&
                    !fullyBooked &&
                    'rounded-full bg-white text-black',
                  // Hoy sin selección
                  isToday &&
                    !selected &&
                    !closed &&
                    !fullyBooked &&
                    !past &&
                    'rounded-full ring-1 ring-white/30',
                )}
              >
                {day.getDate()}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 space-y-4 border-t border-border/60 pt-4">
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-[10px] uppercase tracking-widest text-muted">
          <span>
            <span className="text-[#e8c97a]">Aa</span> Festivo / domingo
          </span>
          <span>
            <span className="text-red-400">Aa</span> Sin disponibilidad
          </span>
        </div>

        {monthHolidays.length > 0 ? (
          <div>
            <p className="ui-label text-muted">Festivos del mes</p>
            <ul className="mt-3 space-y-2">
              {monthHolidays.map((holiday) => {
                const active =
                  hoveredHoliday === holiday.name || selectedHoliday === holiday.name;

                return (
                  <li
                    key={holiday.key}
                    className={cn(
                      'flex items-baseline justify-between gap-4 text-sm transition-colors duration-150',
                      active ? 'text-[#e8c97a]' : 'text-copy',
                    )}
                  >
                    <span className="min-w-0 truncate">{holiday.name}</span>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-muted">
                      {String(holiday.day).padStart(2, '0')}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <p className="text-xs text-muted">Sin festivos nacionales este mes.</p>
        )}
      </div>

      <AnimatePresence>
        {notice && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-2 bottom-2 z-20 sm:inset-x-4"
          >
            <div className="flex items-start justify-between gap-3 border border-border bg-black/95 px-4 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md">
              <p className="text-sm leading-relaxed text-copy">{notice}</p>
              <button
                type="button"
                onClick={() => setNotice(null)}
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-muted transition-colors hover:text-foreground"
                aria-label="Cerrar aviso"
              >
                ×
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
