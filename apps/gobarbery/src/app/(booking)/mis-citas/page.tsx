'use client';

import { AppointmentCard } from '@/components/dashboard/AppointmentCard';
import { trpc } from '@/lib/trpc/client';
import { useState } from 'react';

export default function MisCitasPage() {
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState('');

  const { data: appointments, isLoading } = trpc.appointments.listByPhone.useQuery(
    { phone: submitted },
    { enabled: !!submitted },
  );

  return (
    <div className="mx-auto max-w-2xl py-12 px-6">
      <h1 className="font-heading text-4xl mb-4">Mis Citas</h1>
      <p className="text-muted mb-8">Consulta y gestiona tus citas con tu número de WhatsApp.</p>

      <form
        className="flex gap-2 mb-10"
        onSubmit={(e) => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          setSubmitted(String(form.get('phone')));
        }}
      >
        <input
          name="phone"
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+573001234567"
          pattern="\+[0-9]{7,15}"
          className="flex-1 border border-border bg-transparent px-4 py-3 outline-none focus:border-gold"
        />
        <button
          type="submit"
          className="border border-gold px-6 text-sm text-gold hover:bg-gold hover:text-black"
        >
          Buscar
        </button>
      </form>

      {isLoading && <p className="text-muted">Cargando citas...</p>}

      {submitted && !isLoading && (
        <div className="space-y-4">
          {appointments?.length === 0 && (
            <p className="text-muted">No hay citas registradas con este número.</p>
          )}
          {appointments?.map((row) => (
            <AppointmentCard key={row.appointment.id} row={row} phone={submitted} />
          ))}
        </div>
      )}
    </div>
  );
}
