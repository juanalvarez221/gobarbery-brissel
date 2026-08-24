'use client';

import { GoldButton } from '@/components/shared/GoldButton';
import {
  cancelPrototypeAppointment,
  isPrototypeAppointmentId,
} from '@/lib/prototype-appointments';
import { formatCurrency, cn } from '@/lib/utils';
import { trpc } from '@/lib/trpc/client';
import { useState } from 'react';

export type AppointmentRow = {
  appointment: {
    id: string;
    status: string | null;
    scheduledAt: Date;
    endsAt: Date;
    notes?: string | null;
  };
  serviceName: string | null;
  serviceDuration?: number | null;
  barberName: string | null;
  servicePrice: number | null;
};

const STATUS_LABELS: Record<string, string> = {
  pending: 'Pendiente',
  confirmed: 'Confirmada',
  completed: 'Completada',
  cancelled: 'Cancelada',
  no_show: 'No asistió',
  rescheduled: 'Reagendada',
};

function statusTone(status: string | null) {
  switch (status) {
    case 'confirmed':
      return 'border-white/35 bg-white/[0.06] text-foreground';
    case 'pending':
      return 'border-white/20 bg-white/[0.03] text-platinum-light';
    case 'cancelled':
    case 'no_show':
      return 'border-border text-muted';
    case 'completed':
      return 'border-border/80 text-muted';
    default:
      return 'border-border text-muted';
  }
}

function formatDateParts(date: Date) {
  const day = date.toLocaleDateString('es-CO', { day: '2-digit' });
  const month = date.toLocaleDateString('es-CO', { month: 'short' }).replace('.', '');
  const weekday = date.toLocaleDateString('es-CO', { weekday: 'long' });
  const time = date.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
  return { day, month, weekday, time };
}

function resolveDurationMinutes(row: AppointmentRow) {
  if (row.serviceDuration && row.serviceDuration > 0) return row.serviceDuration;
  const start = new Date(row.appointment.scheduledAt).getTime();
  const end = new Date(row.appointment.endsAt).getTime();
  const mins = Math.round((end - start) / 60_000);
  return mins > 0 ? mins : null;
}

export function AppointmentCard({
  row,
  phone,
  highlighted = false,
  onLocalChange,
}: {
  row: AppointmentRow;
  phone: string;
  highlighted?: boolean;
  onLocalChange?: () => void;
}) {
  const [message, setMessage] = useState('');
  const utils = trpc.useUtils();
  const cancel = trpc.appointments.cancel.useMutation({
    onSuccess: (data) => {
      if (data.requiresPenalty) {
        setMessage(data.message ?? 'Se requiere confirmar penalización');
        return;
      }
      setMessage('Cita cancelada correctamente.');
      utils.appointments.listByPhone.invalidate();
    },
    onError: (err) => setMessage(err.message),
  });

  const { appointment, serviceName, barberName, servicePrice } = row;
  const status = appointment.status ?? 'pending';
  const canCancel = status === 'confirmed' || status === 'pending';
  const { day, month, weekday, time } = formatDateParts(new Date(appointment.scheduledAt));
  const duration = resolveDurationMinutes(row);
  const requiresPenaltyConfirm = message.toLowerCase().includes('penalización');
  const isLocal = isPrototypeAppointmentId(appointment.id);

  const handleCancel = () => {
    if (isLocal) {
      cancelPrototypeAppointment(appointment.id);
      setMessage('Cita cancelada correctamente.');
      onLocalChange?.();
      return;
    }
    cancel.mutate({
      appointmentId: appointment.id,
      phone,
      confirmPenalty: requiresPenaltyConfirm,
    });
  };

  return (
    <article
      className={cn(
        'border bg-surface-raised/80 p-5 sm:p-6',
        highlighted ? 'border-white/25' : 'border-border',
      )}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-4">
          <div
            className="flex h-[4.5rem] w-14 shrink-0 flex-col items-center justify-center border border-border bg-black text-center"
            aria-hidden
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
              {month}
            </span>
            <span className="font-heading text-2xl leading-none text-foreground">{day}</span>
          </div>

          <div className="min-w-0">
            <p className="font-heading text-lg capitalize text-foreground sm:text-xl">
              {serviceName ?? 'Servicio'}
            </p>
            <p className="mt-1 text-sm capitalize text-muted">{weekday}</p>
            <p className="mt-2 font-mono text-sm text-platinum-light">
              {time}
              {duration ? ` · ${duration} min` : ''}
            </p>
          </div>
        </div>

        <span
          className={cn(
            'inline-flex w-fit shrink-0 border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest',
            statusTone(status),
          )}
        >
          {STATUS_LABELS[status] ?? status}
        </span>
      </div>

      <dl className="mt-5 grid gap-3 border-t border-border/80 pt-5 sm:grid-cols-2">
        <div>
          <dt className="ui-label text-muted">Profesional</dt>
          <dd className="mt-1 text-sm text-foreground">{barberName ?? 'Por asignar'}</dd>
        </div>
        <div>
          <dt className="ui-label text-muted">Valor</dt>
          <dd className="mt-1 font-mono text-sm text-foreground">
            {servicePrice != null ? formatCurrency(servicePrice, 'es-CO', 'COP') : 'Consultar'}
          </dd>
        </div>
        {appointment.notes?.trim() && (
          <div className="sm:col-span-2">
            <dt className="ui-label text-muted">Notas</dt>
            <dd className="mt-1 text-sm text-copy">{appointment.notes}</dd>
          </div>
        )}
      </dl>

      {message && (
        <p
          className={cn(
            'mt-4 text-sm',
            requiresPenaltyConfirm ? 'text-platinum-light' : 'text-muted',
          )}
          role="status"
        >
          {message}
        </p>
      )}

      {canCancel && (
        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <GoldButton
            type="button"
            variant="outline"
            disabled={!isLocal && cancel.isPending}
            className="w-full px-4 py-2.5 text-[10px] sm:w-auto"
            onClick={handleCancel}
          >
            {!isLocal && cancel.isPending ? 'Procesando...' : 'Cancelar cita'}
          </GoldButton>

          {requiresPenaltyConfirm && !isLocal && (
            <button
              type="button"
              disabled={cancel.isPending}
              onClick={() =>
                cancel.mutate({
                  appointmentId: appointment.id,
                  phone,
                  confirmPenalty: true,
                })
              }
              className="text-xs uppercase tracking-nav text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              Confirmar cancelación con penalización
            </button>
          )}
        </div>
      )}
    </article>
  );
}
