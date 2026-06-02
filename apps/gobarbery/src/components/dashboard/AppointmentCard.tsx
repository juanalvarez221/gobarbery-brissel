'use client';

import { formatCurrency } from '@/lib/utils';
import { trpc } from '@/lib/trpc/client';
import { useState } from 'react';

type AppointmentRow = {
  appointment: {
    id: string;
    status: string | null;
    scheduledAt: Date;
    endsAt: Date;
  };
  serviceName: string | null;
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

export function AppointmentCard({
  row,
  phone,
}: {
  row: AppointmentRow;
  phone: string;
}) {
  const [message, setMessage] = useState('');
  const utils = trpc.useUtils();
  const cancel = trpc.appointments.cancel.useMutation({
    onSuccess: (data) => {
      if (data.requiresPenalty) {
        setMessage(data.message ?? 'Se requiere confirmar penalización');
        return;
      }
      setMessage('Cita cancelada');
      utils.appointments.listByPhone.invalidate();
    },
  });

  const { appointment, serviceName, barberName, servicePrice } = row;
  const canCancel = appointment.status === 'confirmed' || appointment.status === 'pending';

  return (
    <article className="border border-border p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-heading text-xl">{serviceName}</p>
          <p className="text-muted text-sm mt-1">con {barberName}</p>
          <p className="font-mono text-sm mt-3">
            {new Date(appointment.scheduledAt).toLocaleString('es-CO', {
              dateStyle: 'full',
              timeStyle: 'short',
            })}
          </p>
        </div>
        <span className="font-mono text-xs uppercase tracking-widest text-gold border border-gold/30 px-2 py-1">
          {STATUS_LABELS[appointment.status ?? 'pending']}
        </span>
      </div>
      {servicePrice != null && (
        <p className="font-mono text-sm text-muted mt-4">
          {formatCurrency(servicePrice, 'es-CO', 'COP')}
        </p>
      )}
      {message && <p className="text-sm text-muted mt-3">{message}</p>}
      {canCancel && (
        <div className="mt-4 flex gap-3">
          <button
            type="button"
            onClick={() =>
              cancel.mutate({ appointmentId: appointment.id, phone, confirmPenalty: false })
            }
            disabled={cancel.isPending}
            className="text-sm text-muted hover:text-red-400 transition-colors"
          >
            Cancelar cita
          </button>
          {message.includes('Penalización') && (
            <button
              type="button"
              onClick={() =>
                cancel.mutate({ appointmentId: appointment.id, phone, confirmPenalty: true })
              }
              className="text-sm text-gold underline"
            >
              Confirmar con penalización
            </button>
          )}
        </div>
      )}
    </article>
  );
}
