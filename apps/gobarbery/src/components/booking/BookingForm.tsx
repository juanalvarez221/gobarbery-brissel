'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BookingExtras } from '@/components/booking/BookingExtras';
import { GoldButton } from '@/components/shared/GoldButton';
import { trpc } from '@/lib/trpc/client';
import { useBookingStore } from '@/stores/booking-store';

export function BookingForm() {
  const router = useRouter();
  const store = useBookingStore();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [defaultPhone, setDefaultPhone] = useState('');

  const { data: demoConfig } = trpc.demo.config.useQuery();

  useEffect(() => {
    if (demoConfig?.demoMode && demoConfig.demoTestRecipient) {
      setDefaultPhone(demoConfig.demoTestRecipient);
    }
  }, [demoConfig]);

  const create = trpc.appointments.create.useMutation({
    onSuccess: () => {
      setSuccess(true);
      store.reset();
      setTimeout(() => router.push('/mis-citas'), 2000);
    },
    onError: (err) => setError(err.message),
  });

  if (!store.isComplete()) {
    return (
      <p className="text-muted">
        Completa los pasos anteriores antes de confirmar.{' '}
        <a href="/agendar" className="text-gold-light underline">
          Volver al inicio
        </a>
      </p>
    );
  }

  if (success) {
    return (
      <div className="card-elegant border-gold/30 p-8 text-center">
        <p className="font-heading text-2xl text-foreground">¡Cita confirmada!</p>
        <p className="text-muted mt-2 text-sm">Redirigiendo a mis citas...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <BookingExtras />

      <form
        className="space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          setError('');
          const form = new FormData(e.currentTarget);
          create.mutate({
            serviceId: store.serviceId!,
            barberId: store.barberId!,
            scheduledAt: new Date(store.scheduledAt!),
            clientName: String(form.get('name')),
            clientPhone: String(form.get('phone')),
            clientEmail: String(form.get('email') || ''),
            notes: String(form.get('notes') || ''),
            silentMode: store.silentMode ?? false,
            drinkProductId: store.drinkProductId,
            crossSellProductId: store.crossSellProductId,
            preferredMusic: store.preferredMusic,
            preferredFootballTeam: store.preferredFootballTeam,
            preferredTv: store.preferredTv,
          });
        }}
      >
        {error && <p className="text-sm text-red-400">{error}</p>}
        <div>
          <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted">
            Nombre completo
          </label>
          <input
            name="name"
            type="text"
            required
            className="w-full border border-border bg-surface-raised px-4 py-3 text-foreground outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted">
            WhatsApp (E.164)
          </label>
          <input
            name="phone"
            type="tel"
            required
            defaultValue={defaultPhone}
            pattern="\+[0-9]{7,15}"
            className="w-full border border-border bg-surface-raised px-4 py-3 text-foreground outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted">
            Email (opcional)
          </label>
          <input
            name="email"
            type="email"
            className="w-full border border-border bg-surface-raised px-4 py-3 text-foreground outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted">
            Notas
          </label>
          <textarea
            name="notes"
            rows={2}
            className="w-full border border-border bg-surface-raised px-4 py-3 text-foreground outline-none focus:border-gold"
          />
        </div>
        <GoldButton type="submit" disabled={create.isPending} className="w-full">
          {create.isPending ? 'Confirmando...' : 'Confirmar reserva'}
        </GoldButton>
      </form>
    </div>
  );
}
