'use client';

import { BRAND_COPY } from '@/lib/brand-copy';
import { ExperiencePillarIcon, PILLAR_META } from '@/components/marketing/ExperiencePillarIcon';
import { SectionHeader } from '@/components/motion/SectionHeader';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { AmbientBackground } from '@/components/motion/AmbientBackground';

export function WhyUs() {
  return (
    <section
      id="experiencia"
      className="layout-section relative overflow-hidden border-y border-border bg-background px-4 sm:px-6"
    >
      <AmbientBackground variant="section" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeader
          align="center"
          className="mb-10 sm:mb-12"
          eyebrow="Experiencia"
          title={BRAND_COPY.experienceTitle}
          description={BRAND_COPY.experienceIntro}
        />

        <Stagger className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {BRAND_COPY.whyUs.map((reason) => {
            const meta = PILLAR_META[reason.title] ?? { icon: 'scissors' as const, index: '01' };

            return (
              <StaggerItem key={reason.title}>
                <article className="card-elegant group flex h-full flex-col p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <ExperiencePillarIcon icon={meta.icon} />
                    <span className="ui-label text-muted">{meta.index}</span>
                  </div>
                  <h3 className="font-heading mb-2 text-sm sm:text-base">{reason.title}</h3>
                  <p className="text-sm leading-relaxed text-copy">{reason.desc}</p>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
