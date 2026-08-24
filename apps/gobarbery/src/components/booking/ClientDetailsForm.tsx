'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { CountryFlag } from '@/components/shared/CountryFlag';
import { GoldButton } from '@/components/shared/GoldButton';
import {
  buildE164,
  DIAL_COUNTRIES,
  findCountryByIso,
  splitE164Phone,
} from '@/lib/dial-countries';
import { cn } from '@/lib/utils';
import { useBookingStore } from '@/stores/booking-store';

export function ClientDetailsForm() {
  const router = useRouter();
  const storedName = useBookingStore((s) => s.clientName);
  const storedPhone = useBookingStore((s) => s.clientPhone);
  const storedEmail = useBookingStore((s) => s.clientEmail);
  const setClientDetails = useBookingStore((s) => s.setClientDetails);

  const initial = splitE164Phone(storedPhone);
  const [name, setName] = useState(storedName ?? '');
  const [countryIso, setCountryIso] = useState(initial.iso);
  const [phoneLocal, setPhoneLocal] = useState(initial.national);
  const [email, setEmail] = useState(storedEmail ?? '');
  const [error, setError] = useState('');
  const [listOpen, setListOpen] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const selectedCountry = findCountryByIso(countryIso) ?? DIAL_COUNTRIES[0];

  useEffect(() => {
    if (storedName) setName(storedName);
    if (storedPhone) {
      const parts = splitE164Phone(storedPhone);
      setCountryIso(parts.iso);
      setPhoneLocal(parts.national);
    }
    if (storedEmail) setEmail(storedEmail);
  }, [storedName, storedPhone, storedEmail]);

  useEffect(() => {
    if (!listOpen) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!listRef.current?.contains(event.target as Node)) {
        setListOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setListOpen(false);
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [listOpen]);

  const canSubmit = useMemo(() => {
    const digits = phoneLocal.replace(/\D/g, '');
    const { min, max } = selectedCountry.nationalLength;
    return (
      name.trim().length >= 2 &&
      digits.length >= min &&
      digits.length <= max &&
      email.includes('@')
    );
  }, [name, phoneLocal, email, selectedCountry]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setError('Escribe tu nombre completo.');
      return;
    }

    const digits = phoneLocal.replace(/\D/g, '');
    const { min, max } = selectedCountry.nationalLength;
    if (digits.length < min || digits.length > max) {
      setError('Revisa tu número de celular.');
      return;
    }

    const normalized = buildE164(selectedCountry.dial, digits);
    if (!normalized) {
      setError('Revisa tu número de celular.');
      return;
    }

    const trimmedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Revisa tu correo electrónico.');
      return;
    }

    setClientDetails({
      name: trimmedName,
      phone: normalized,
      email: trimmedEmail,
    });
    router.push('/agendar/servicio');
  };

  return (
    <form
      id="booking-datos-form"
      onSubmit={handleSubmit}
      className="mx-auto max-w-lg space-y-5 sm:space-y-6"
      noValidate
    >
      <div>
        <label
          htmlFor="booking-name"
          className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-muted"
        >
          Nombre completo
        </label>
        <input
          id="booking-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tu nombre"
          className="w-full border border-border bg-surface-raised px-4 py-3.5 text-base text-foreground outline-none transition-colors focus:border-white/35 sm:text-sm"
        />
      </div>

      <div className="relative z-20" ref={listRef}>
        <label
          htmlFor="booking-phone"
          className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-muted"
        >
          Celular / WhatsApp
        </label>

        <div
          className={cn(
            'flex border border-border',
            listOpen ? 'border-white/35' : 'focus-within:border-white/35',
            'focus-within:shadow-[0_0_0_1px_rgba(255,255,255,0.12)]',
          )}
        >
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={listOpen}
            aria-label={`País ${selectedCountry.name}, indicativo +${selectedCountry.dial}`}
            onClick={() => setListOpen((open) => !open)}
            className="flex min-h-11 shrink-0 cursor-pointer items-center gap-2 border-r border-border bg-black px-3 py-3.5 text-foreground transition-colors hover:bg-white/[0.04]"
          >
            <CountryFlag iso={selectedCountry.iso} className="h-3.5 w-5 shrink-0" />
            <span className="font-mono text-sm">+{selectedCountry.dial}</span>
            <span className="text-[10px] text-muted" aria-hidden>
              {listOpen ? '▴' : '▾'}
            </span>
          </button>

          <input
            id="booking-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            required
            value={phoneLocal}
            onChange={(e) => {
              const digits = e.target.value
                .replace(/\D/g, '')
                .slice(0, selectedCountry.nationalLength.max);
              setPhoneLocal(digits);
            }}
            placeholder="Tu celular"
            className="min-w-0 flex-1 border-0 bg-transparent px-4 py-3.5 text-base text-foreground outline-none placeholder:text-muted sm:text-sm"
          />
        </div>

        {listOpen && (
          <ul
            role="listbox"
            aria-label="Indicativo del país"
            className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[min(16rem,45vh)] overflow-y-auto border border-border bg-[#0a0a0a] py-1 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
          >
            {DIAL_COUNTRIES.map((country) => {
              const active = country.iso === selectedCountry.iso;
              return (
                <li key={country.iso} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onClick={() => {
                      setCountryIso(country.iso);
                      setListOpen(false);
                    }}
                    className={cn(
                      'flex min-h-11 w-full cursor-pointer items-center gap-3 px-3 py-3 text-left text-sm transition-colors',
                      active
                        ? 'bg-white/[0.08] text-foreground'
                        : 'text-copy hover:bg-white/[0.05]',
                    )}
                  >
                    <CountryFlag iso={country.iso} className="h-4 w-6 shrink-0" />
                    <span className="min-w-0 flex-1 truncate">{country.name}</span>
                    <span className="font-mono text-xs text-muted">+{country.dial}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <p className="mt-2 text-xs text-muted">Te contactaremos por WhatsApp para confirmar.</p>
      </div>

      <div>
        <label
          htmlFor="booking-email"
          className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-muted"
        >
          Correo electrónico
        </label>
        <input
          id="booking-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Tu correo"
          className="w-full border border-border bg-surface-raised px-4 py-3.5 text-base text-foreground outline-none transition-colors focus:border-white/35 sm:text-sm"
        />
      </div>

      {error && (
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>
      )}

      {/* Desktop submit */}
      <GoldButton type="submit" disabled={!canSubmit} className="hidden w-full sm:inline-flex">
        Continuar
      </GoldButton>

      {/* Mobile sticky CTA */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pt-3 backdrop-blur-xl sm:hidden"
        style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      >
        <GoldButton
          type="submit"
          form="booking-datos-form"
          disabled={!canSubmit}
          className="min-h-11 w-full"
        >
          Continuar
        </GoldButton>
      </div>
    </form>
  );
}
