'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { BookingConfirmSidebar } from '@/components/booking/BookingConfirmSidebar';
import { BookingExperiencePanel } from '@/components/booking/BookingExperiencePanel';
import { BookingSuccessCelebration } from '@/components/booking/BookingSuccessCelebration';
import {
  formatClearAppointmentDate,
  formatClearAppointmentTime,
} from '@/lib/format-appointment';
import {
  isPreviewCatalogId,
  savePrototypeAppointment,
} from '@/lib/prototype-appointments';
import { formatCurrency } from '@/lib/utils';
import { trpc } from '@/lib/trpc/client';
import { useBookingStore } from '@/stores/booking-store';

export { formatClearAppointmentDate, formatClearAppointmentTime } from '@/lib/format-appointment';

const FORM_ID = 'booking-confirm-form';

export function BookingForm() {
  const router = useRouter();
  const store = useBookingStore();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [notes, setNotes] = useState('');
  const [showNotes, setShowNotes] = useState(false);
  const redirectTelRef = useRef('');

  const create = trpc.appointments.create.useMutation({
    onSuccess: (_data, variables) => {
      redirectTelRef.current = encodeURIComponent(variables.clientPhone);
      setSuccess(true);
    },
    onError: (err) => setError(err.message),
  });

  if (success) {
    return (
      <BookingSuccessCelebration
        onComplete={() => {
          store.reset();
          router.push(`/mis-citas?tel=${redirectTelRef.current}`);
        }}
      />
    );
  }

  if (!store.isComplete() || !store.scheduledAt) {
    return (
      <p className="text-muted">
        Completa los pasos anteriores antes de confirmar.{' '}
        <Link href="/agendar" className="text-platinum-light underline underline-offset-4">
          Volver al inicio
        </Link>
      </p>
    );
  }

  const dateLabel = formatClearAppointmentDate(store.scheduledAt);
  const timeLabel = formatClearAppointmentTime(store.scheduledAt);
  const serviceLabel = store.serviceName
    ? store.serviceName.charAt(0).toUpperCase() + store.serviceName.slice(1)
    : 'Servicio';
  const total = store.totalCents();

  const buildNotes = () =>
    [
      notes.trim() || null,
      ...store.extras.map(
        (item) =>
          `${item.kind === 'drink' ? 'Bebida' : 'Cera'}: ${item.name} x${item.qty} (${formatCurrency(item.unitPriceCents * item.qty, 'es-CO', 'COP')})`,
      ),
      store.preferredMusic ? `Música: ${store.preferredMusic}` : null,
      store.preferredTowel ? `Extra: ${store.preferredTowel}` : null,
      store.silentMode ? 'Cita silenciosa' : null,
    ]
      .filter(Boolean)
      .join(' | ') || undefined;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const composedNotes = buildNotes();
    redirectTelRef.current = encodeURIComponent(store.clientPhone!);

    // Sin BD (o catálogo fallback) confirmamos en modo vista previa local.
    if (isPreviewCatalogId(store.serviceId) || isPreviewCatalogId(store.barberId)) {
      savePrototypeAppointment({
        clientName: store.clientName!,
        clientPhone: store.clientPhone!,
        clientEmail: store.clientEmail || '',
        serviceName: store.serviceName || 'Servicio',
        servicePrice: store.totalCents(),
        serviceDuration: store.serviceDuration || 30,
        barberName: store.barberName || 'Profesional',
        scheduledAt: store.scheduledAt!,
        notes: composedNotes,
      });
      setSuccess(true);
      return;
    }

    create.mutate({
      serviceId: store.serviceId!,
      barberId: store.barberId!,
      scheduledAt: new Date(store.scheduledAt!),
      clientName: store.clientName!,
      clientPhone: store.clientPhone!,
      clientEmail: store.clientEmail || '',
      notes: composedNotes,
      silentMode: store.silentMode ?? false,
      drinkProductId: store.extras.find((e) => e.kind === 'drink')?.id,
      crossSellProductId: store.extras.find((e) => e.kind === 'wax')?.id,
      preferredMusic: store.preferredMusic,
      preferredFootballTeam: store.preferredFootballTeam,
      preferredTv: store.preferredTv,
      preferredScent: store.preferredScent,
      preferredTowel: store.preferredTowel,
      preferredPace: store.preferredPace,
      preferredTalk: store.preferredTalk,
      preferredFinishing: store.preferredFinishing,
      preferredLighting: store.preferredLighting,
    });
  };

  return (
    <>
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(300px,360px)] lg:gap-10 xl:gap-12">
        {/* Mobile snapshot — desktop uses sticky sidebar */}
        <section className="mb-8 border border-border bg-surface-raised/50 lg:hidden">
          <div className="border-b border-border px-4 py-4">
            <p className="ui-label text-muted">Tu cita</p>
            <p className="mt-2 font-heading text-xl text-foreground">{dateLabel}</p>
            <p className="mt-1 font-mono text-sm text-platinum-light">{timeLabel}</p>
          </div>
          <dl className="space-y-2 px-4 py-4 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Cliente</dt>
              <dd className="text-right text-foreground">{store.clientName}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Servicio</dt>
              <dd className="text-right text-foreground">{serviceLabel}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Profesional</dt>
              <dd className="text-right text-foreground">{store.barberName}</dd>
            </div>
            <div className="flex justify-between gap-3 border-t border-border pt-3">
              <dt className="text-muted">Total</dt>
              <dd className="font-heading text-lg text-foreground">
                {total > 0 ? formatCurrency(total, 'es-CO', 'COP') : '—'}
              </dd>
            </div>
          </dl>
          <div className="flex gap-2 border-t border-border px-2 py-2">
            <Link
              href="/agendar/fecha"
              className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center px-2 text-xs text-muted transition-colors hover:text-foreground"
            >
              Ajustar horario
            </Link>
            <Link
              href="/agendar/barbero"
              className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center px-2 text-xs text-muted transition-colors hover:text-foreground"
            >
              Cambiar barbero
            </Link>
          </div>
        </section>

        <div className="min-w-0 pb-[calc(3.5rem+env(safe-area-inset-bottom))] sm:pb-0 lg:pb-0">
          <div className="mb-8 hidden lg:block">
            <p className="text-sm leading-relaxed text-muted">
              Revisa extras y productos. El resumen permanece fijo a la derecha.
            </p>
          </div>
          <div className="mb-6 lg:hidden">
            <p className="text-sm leading-relaxed text-muted">
              Revisa extras y confirma cuando todo esté listo.
            </p>
          </div>

          <BookingExperiencePanel />

          <form id={FORM_ID} className="mt-10 space-y-5 border-t border-border pt-8" onSubmit={submit}>
            {!showNotes ? (
              <button
                type="button"
                onClick={() => setShowNotes(true)}
                className="inline-flex min-h-11 cursor-pointer items-center text-xs uppercase tracking-nav text-muted transition-colors hover:text-foreground"
              >
                + Agregar una nota
              </button>
            ) : (
              <div>
                <label
                  htmlFor="booking-notes"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-muted"
                >
                  Nota para el equipo
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Opcional"
                  className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-white/35"
                />
              </div>
            )}

            {error && (
              <p className="text-sm text-red-400" role="alert">
                {error}
              </p>
            )}

            <div className="hidden pt-2 lg:block">
              <Link
                href="/agendar/fecha"
                className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-foreground"
              >
                ← Ajustar fecha u horario
              </Link>
            </div>
          </form>
        </div>

        {/* Stretch with the left column so sticky can travel the full page height */}
        <aside className="relative hidden lg:block">
          <div className="sticky top-20 z-30 max-h-[calc(100vh-6rem)] overflow-y-auto overscroll-contain pr-0.5 sm:top-24">
            <BookingConfirmSidebar formId={FORM_ID} isSubmitting={create.isPending} />
          </div>
        </aside>
      </div>

      <BookingConfirmSidebar
        formId={FORM_ID}
        isSubmitting={create.isPending}
        variant="mobile-bar"
      />
    </>
  );
}
