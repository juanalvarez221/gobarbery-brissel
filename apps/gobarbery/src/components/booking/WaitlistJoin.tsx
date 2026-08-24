'use client';

import { useState } from 'react';
import { GoldButton } from '@/components/shared/GoldButton';
import { trpc } from '@/lib/trpc/client';
import { useBookingStore } from '@/stores/booking-store';

export function WaitlistJoin() {
  const { barberId, serviceId, date } = useBookingStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [done, setDone] = useState(false);

  const join = trpc.waitlist.join.useMutation({
    onSuccess: () => setDone(true),
  });

  if (!barberId || !serviceId || !date) return null;

  if (done) {
    return (
      <div className="mt-6 border border-gold/30 bg-gold/10 p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold-light">
          Lista de espera
        </p>
        <p className="text-foreground mt-2 text-sm leading-relaxed">
          Estás en la lista. Si se libera un cupo que encaje con tu servicio, te avisamos por
          WhatsApp. Tendrás unos minutos para confirmar antes de pasar al siguiente cliente.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 border border-border bg-surface-raised p-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold-light">
        Día completo
      </p>
      <p className="text-muted mt-2 text-sm leading-relaxed">
        Anótate en la lista de espera. Solo recibirás alertas si el tiempo liberado coincide con la
        duración de tu servicio. Prioridad por puntualidad y fidelidad.
      </p>
      <div className="mt-4 space-y-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tu nombre"
          className="min-h-11 w-full border border-border bg-carbon px-3 py-3 text-sm text-foreground outline-none focus:border-gold"
        />
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="WhatsApp / teléfono"
          className="min-h-11 w-full border border-border bg-carbon px-3 py-3 text-sm text-foreground outline-none focus:border-gold"
        />
        <GoldButton
          type="button"
          className="w-full px-4 text-[10px]"
          disabled={join.isPending || name.length < 2 || phone.length < 8}
          onClick={() =>
            join.mutate({
              clientName: name,
              clientPhone: phone,
              barberId,
              serviceId,
              preferredDate: date,
            })
          }
        >
          {join.isPending ? 'Registrando…' : 'Unirme a lista de espera'}
        </GoldButton>
      </div>
      {join.error && (
        <p className="mt-2 text-sm text-red-400">{join.error.message}</p>
      )}
    </div>
  );
}
