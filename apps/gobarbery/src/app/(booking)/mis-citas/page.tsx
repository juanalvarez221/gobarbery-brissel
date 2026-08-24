'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AppointmentCard, type AppointmentRow } from '@/components/dashboard/AppointmentCard';
import { GoldButton } from '@/components/shared/GoldButton';
import {
  listPrototypeAppointmentsByPhone,
  mergeAppointmentRows,
} from '@/lib/prototype-appointments';
import { normalizeToE164, cn } from '@/lib/utils';
import { trpc } from '@/lib/trpc/client';

function isUpcoming(row: AppointmentRow) {
  const status = row.appointment.status ?? 'pending';
  if (status === 'cancelled' || status === 'completed' || status === 'no_show') return false;
  return new Date(row.appointment.scheduledAt).getTime() >= Date.now() - 30 * 60 * 1000;
}

function maskPhone(phone: string) {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 4) return phone;
  return `+${digits.slice(0, digits.length - 4).replace(/\d/g, '•')}${digits.slice(-4)}`;
}

export default function MisCitasPage() {
  const [phoneInput, setPhoneInput] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [formError, setFormError] = useState('');
  const [localVersion, setLocalVersion] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('tel') ?? params.get('phone');
    if (!fromQuery) return;
    const normalized = normalizeToE164(fromQuery);
    if (!normalized) return;
    setPhoneInput(normalized.replace(/^\+57/, ''));
    setSubmitted(normalized);
  }, []);

  const { data, isLoading, isFetching, isError, error } = trpc.appointments.listByPhone.useQuery(
    { phone: submitted },
    { enabled: !!submitted, retry: false },
  );

  const localAppointments = useMemo(() => {
    if (!submitted) return [] as AppointmentRow[];
    void localVersion;
    return listPrototypeAppointmentsByPhone(submitted);
  }, [submitted, localVersion]);

  const appointments = useMemo(
    () => mergeAppointmentRows(isError ? undefined : data?.appointments, localAppointments),
    [data?.appointments, localAppointments, isError],
  );

  const pending = useMemo(() => appointments.filter(isUpcoming), [appointments]);
  const history = useMemo(() => appointments.filter((row) => !isUpcoming(row)), [appointments]);
  const showRemoteError = isError && localAppointments.length === 0;
  const queryBusy = (isLoading || isFetching) && localAppointments.length === 0;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');
    const normalized = normalizeToE164(phoneInput);
    if (!normalized) {
      setFormError('Ingresa un celular válido. Ejemplo: 300 123 4567');
      return;
    }
    setSubmitted(normalized);
  };

  const handleReset = () => {
    setSubmitted('');
    setPhoneInput('');
    setFormError('');
  };

  const refreshLocal = () => setLocalVersion((v) => v + 1);

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-8 sm:mb-10">
        <p className="section-eyebrow mb-3">Gestión</p>
        <h1 className="section-title">Mis citas</h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          Ingresa tu número de celular para ver citas pendientes, horarios y detalles de tu reserva.
        </p>
      </header>

      {!submitted ? (
        <section className="border border-border bg-surface-raised/90 p-5 sm:p-8">
          <div className="mb-6">
            <h2 className="font-heading text-lg text-foreground sm:text-xl">Confirma tu celular</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Usamos el mismo WhatsApp con el que agendaste. No enviamos mensajes solo por consultar.
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit} noValidate>
            <div>
              <label
                htmlFor="mis-citas-phone"
                className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-muted"
              >
                Número de celular
              </label>
              <div className="flex overflow-hidden border border-border focus-within:border-white/35 focus-within:shadow-[0_0_0_1px_rgba(255,255,255,0.12)]">
                <span className="flex items-center border-r border-border bg-black px-3 font-mono text-sm text-muted">
                  +57
                </span>
                <input
                  id="mis-citas-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="300 123 4567"
                  aria-invalid={!!formError}
                  aria-describedby={formError ? 'mis-citas-phone-error' : 'mis-citas-phone-hint'}
                  className="min-w-0 flex-1 border-0 bg-transparent px-4 py-3.5 text-foreground outline-none placeholder:text-muted"
                />
              </div>
              <p id="mis-citas-phone-hint" className="mt-2 text-xs text-muted">
                También puedes escribirlo con indicativo: +57 300 123 4567
              </p>
              {formError && (
                <p id="mis-citas-phone-error" className="mt-2 text-sm text-red-400" role="alert">
                  {formError}
                </p>
              )}
            </div>

            <GoldButton type="submit" className="w-full">
              Ver mis citas
            </GoldButton>
          </form>
        </section>
      ) : (
        <div className="space-y-8">
          <section className="flex flex-col gap-4 border border-border bg-surface-raised/80 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div>
              <p className="ui-label text-muted">Consultando</p>
              <p className="mt-1 font-mono text-sm text-foreground">
                {data?.client?.name ? `${data.client.name} · ` : ''}
                {maskPhone(submitted)}
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-11 cursor-pointer items-center text-left text-xs uppercase tracking-nav text-muted transition-colors hover:text-foreground sm:text-right"
            >
              Cambiar número
            </button>
          </section>

          {(queryBusy) && (
            <div className="space-y-3" aria-busy="true" aria-live="polite">
              <div className="h-36 animate-pulse border border-border bg-border/20" />
              <div className="h-36 animate-pulse border border-border bg-border/20" />
            </div>
          )}

          {showRemoteError && (
            <div className="border border-border px-4 py-5 text-sm text-muted" role="alert">
              No pudimos consultar tus citas ahora. {error.message}
              <div className="mt-4">
                <GoldButton href="/agendar" className="w-full sm:w-auto">
                  Agendar cita
                </GoldButton>
              </div>
            </div>
          )}

          {!queryBusy && !showRemoteError && (
            <>
              {isError && localAppointments.length > 0 && (
                <p className="border border-border px-4 py-3 text-xs text-muted">
                  Mostrando citas guardadas en este dispositivo (vista previa sin base de datos).
                </p>
              )}

              <section className="space-y-4">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h2 className="font-heading text-lg text-foreground">Pendientes</h2>
                    <p className="mt-1 text-xs text-muted">
                      {pending.length === 0
                        ? 'No tienes citas próximas con este número.'
                        : `${pending.length} ${pending.length === 1 ? 'cita activa' : 'citas activas'}`}
                    </p>
                  </div>
                </div>

                {pending.length === 0 ? (
                  <div className="border border-dashed border-border px-5 py-8 text-center">
                    <p className="text-sm text-muted">
                      Cuando reserves, aquí verás fecha, hora, profesional y valor.
                    </p>
                    <GoldButton href="/agendar" className="mt-5 w-full sm:w-auto">
                      Agendar cita
                    </GoldButton>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pending.map((row) => (
                      <AppointmentCard
                        key={row.appointment.id}
                        row={row}
                        phone={submitted}
                        highlighted
                        onLocalChange={refreshLocal}
                      />
                    ))}
                  </div>
                )}
              </section>

              {history.length > 0 && (
                <section className="space-y-4">
                  <div>
                    <h2 className="font-heading text-lg text-foreground">Historial</h2>
                    <p className="mt-1 text-xs text-muted">Citas anteriores o canceladas</p>
                  </div>
                  <div className={cn('space-y-4', history.length > 3 && 'opacity-95')}>
                    {history.map((row) => (
                      <AppointmentCard
                        key={row.appointment.id}
                        row={row}
                        phone={submitted}
                        onLocalChange={refreshLocal}
                      />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
