'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BarberPortrait } from '@/components/shared/BarberPortrait';
import { GoldButton } from '@/components/shared/GoldButton';
import {
  resolveBarberBio,
  resolveBarberPhoto,
  resolveBarberSpecialties,
  resolveBarberTagline,
} from '@/lib/barbers-catalog';

export type BarberProfile = {
  id: string;
  name: string;
  slug: string;
  bio?: string | null;
  photoUrl?: string | null;
};

type BarberProfileModalProps = {
  barber: BarberProfile | null;
  onClose: () => void;
};

export function BarberProfileModal({ barber, onClose }: BarberProfileModalProps) {
  useEffect(() => {
    if (!barber) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [barber, onClose]);

  const photoUrl = barber ? resolveBarberPhoto(barber.slug, barber.photoUrl) : null;
  const bio = barber ? resolveBarberBio(barber.slug, barber.bio) : '';
  const tagline = barber ? resolveBarberTagline(barber.slug, barber.bio) : '';
  const specialties = barber ? resolveBarberSpecialties(barber.slug) : [];

  return (
    <AnimatePresence>
      {barber && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="barber-modal-title"
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            aria-label="Cerrar"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden border border-border bg-graphite shadow-elevated sm:max-h-[85vh]"
          >
            <div className="relative shrink-0">
              {photoUrl ? (
                <BarberPortrait
                  src={photoUrl}
                  name={barber.name}
                  alt={barber.name}
                  className="aspect-[16/10] w-full max-h-[240px]"
                  sizes="512px"
                />
              ) : (
                <div className="aspect-[16/10] max-h-[240px] w-full bg-surface-raised" />
              )}
              <button
                type="button"
                onClick={onClose}
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-border bg-background/90 text-foreground backdrop-blur-sm transition-colors hover:border-foreground/40"
                aria-label="Cerrar perfil"
              >
                ×
              </button>
            </div>

            <div className="flex flex-1 flex-col overflow-y-auto p-6 sm:p-8">
              <p className="ui-label text-muted">Profesional GoBarbery</p>
              <h2 id="barber-modal-title" className="mt-2 font-heading text-2xl text-foreground">
                {barber.name}
              </h2>
              <p className="mt-3 text-sm text-platinum-light">{tagline}</p>
              <div className="divider-shimmer my-5 h-px w-12" aria-hidden />

              {specialties.length > 0 && (
                <div className="mb-5 flex flex-wrap gap-2">
                  {specialties.map((item) => (
                    <span
                      key={item}
                      className="border border-border px-2.5 py-1 text-[9px] uppercase tracking-brand text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}

              {bio && <p className="text-sm leading-relaxed text-copy">{bio}</p>}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <GoldButton href={`/agendar/barbero?barber=${barber.slug}`} className="w-full sm:flex-1">
                  Agendar cita
                </GoldButton>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-gold-outline w-full px-4 py-2.5 text-[10px] sm:flex-1"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
