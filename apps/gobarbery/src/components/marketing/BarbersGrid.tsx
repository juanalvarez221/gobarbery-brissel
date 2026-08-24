'use client';

import { useState } from 'react';
import { BarberPortrait } from '@/components/shared/BarberPortrait';
import { BarberProfileModal, type BarberProfile } from '@/components/marketing/BarberProfileModal';
import { SectionHeader } from '@/components/motion/SectionHeader';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { GraphiteLightningFx } from '@/components/motion/GraphiteLightningFx';
import { BUSINESS_BARBERS, resolveBarberPhoto, TEAM_TRAINING_NOTE } from '@/lib/barbers-catalog';
import { BRAND_COPY } from '@/lib/brand-copy';
import { trpc } from '@/lib/trpc/client';

const FALLBACK_BARBERS = BUSINESS_BARBERS.map((barber, index) => ({
  id: String(index + 1),
  name: barber.name,
  slug: barber.slug,
  bio: barber.bio,
  photoUrl: barber.photoUrl,
}));

type Props = { showTitle?: boolean };

export function BarbersGrid({ showTitle = true }: Props) {
  const { data: barbers } = trpc.barbers.list.useQuery(undefined, { retry: false });
  const items: BarberProfile[] = barbers?.length ? barbers : FALLBACK_BARBERS;
  const [selected, setSelected] = useState<BarberProfile | null>(null);

  return (
    <>
      <section
        data-marketing-section="profesionales"
        className={
          showTitle
            ? 'relative overflow-hidden border-y border-border bg-surface-raised px-4 py-12 sm:px-6 sm:py-16'
            : 'relative overflow-hidden bg-surface-raised'
        }
        id="profesionales"
      >
        <GraphiteLightningFx seed="b" />
        <div className="relative z-10 mx-auto max-w-6xl">
          {showTitle && (
            <SectionHeader
              className="mb-8 sm:mb-10"
              align="center"
              eyebrow="Equipo"
              title="Profesionales"
              description={BRAND_COPY.professionalsIntro}
            />
          )}

          <Stagger className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {items.map((barber, index) => {
              const photoUrl = resolveBarberPhoto(barber.slug, barber.photoUrl);

              return (
                <StaggerItem key={barber.id}>
                  <article className="card-elegant group flex flex-col overflow-hidden">
                    <div className="relative min-h-[240px] flex-1 overflow-hidden sm:min-h-[300px] lg:min-h-[340px]">
                      {photoUrl ? (
                        <BarberPortrait
                          src={photoUrl}
                          name={barber.name}
                          alt={`${barber.name}, profesional GoBarbery`}
                          className="absolute inset-0 h-full w-full"
                          objectPosition="center 20%"
                          priority={index < 2}
                          sizes="(max-width: 640px) 45vw, 280px"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-surface-raised" />
                      )}
                    </div>

                    <div className="shrink-0 border-t border-border/60 bg-surface-raised/95 p-3 text-center backdrop-blur-sm transition-colors duration-500 group-hover:bg-white/[0.03] sm:p-4">
                      <h3 className="font-heading text-base text-foreground transition-colors duration-500 group-hover:text-platinum-light sm:text-lg">
                        {barber.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setSelected(barber)}
                        className="interactive-row focus-ring mt-3 w-full border border-border py-2 text-[10px] uppercase tracking-brand text-foreground transition-all duration-500 hover:border-foreground/40 hover:bg-white/[0.05] group-hover:border-white/30"
                        aria-label={`Conoce más sobre ${barber.name}`}
                      >
                        Conócelo más
                      </button>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>

          {showTitle && (
            <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-muted sm:mt-10 sm:text-sm">
              {TEAM_TRAINING_NOTE}
            </p>
          )}
        </div>
      </section>

      <BarberProfileModal barber={selected} onClose={() => setSelected(null)} />
    </>
  );
}
