'use client';

import { useState } from 'react';
import { BarberPortrait } from '@/components/shared/BarberPortrait';
import { BarberProfileModal, type BarberProfile } from '@/components/marketing/BarberProfileModal';
import { SectionHeader } from '@/components/motion/SectionHeader';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { GraphiteLightningFx } from '@/components/motion/GraphiteLightningFx';
import { BRAND_COPY } from '@/lib/brand-copy';
import { BUSINESS_BARBERS, resolveBarberPhoto } from '@/lib/barbers-catalog';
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
        className={
          showTitle
            ? 'relative overflow-hidden border-y border-border bg-graphite px-4 py-12 sm:px-6 sm:py-16'
            : 'relative overflow-hidden bg-graphite'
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
              title="Nuestros profesionales"
              description={BRAND_COPY.professionalsIntro}
            />
          )}

          <Stagger className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {items.map((barber, index) => {
              const photoUrl = resolveBarberPhoto(barber.slug, barber.photoUrl);

              return (
                <StaggerItem key={barber.id}>
                  <article className="card-elegant group overflow-hidden">
                    <div className="relative">
                      {photoUrl ? (
                        <BarberPortrait
                          src={photoUrl}
                          name={barber.name}
                          alt={`${barber.name}, profesional GoBarbery`}
                          className="aspect-[4/5] w-full max-h-[200px] sm:max-h-[240px]"
                          priority={index < 2}
                          sizes="(max-width: 640px) 45vw, 220px"
                        />
                      ) : (
                        <div className="aspect-[4/5] max-h-[200px] w-full bg-surface-raised sm:max-h-[240px]" />
                      )}
                    </div>

                    <div className="p-4 text-center sm:p-5">
                      <h3 className="font-heading text-base text-foreground sm:text-lg">{barber.name}</h3>
                      <button
                        type="button"
                        onClick={() => setSelected(barber)}
                        className="mt-4 w-full border border-border py-2.5 text-[10px] uppercase tracking-brand text-foreground transition-colors hover:border-foreground/40 hover:bg-white/[0.04]"
                      >
                        Conócelo más
                      </button>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <BarberProfileModal barber={selected} onClose={() => setSelected(null)} />
    </>
  );
}
