'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { BRAND_COPY } from '@/lib/brand-copy';
import { WhyUsPillar, WhyUsTimeline } from '@/components/marketing/WhyUsPillar';
import { GraphiteLightningFx } from '@/components/motion/GraphiteLightningFx';
import { SectionHeader } from '@/components/motion/SectionHeader';
import { AmbientBackground } from '@/components/motion/AmbientBackground';
import { MOTION_EASE, viewportOnce } from '@/lib/motion-presets';

export function WhyUs() {
  const reduceMotion = useReducedMotion();
  const pillars = BRAND_COPY.whyUs;

  return (
    <section
      id="experiencia"
      data-marketing-section="experiencia"
      className="layout-section relative overflow-hidden border-y border-border bg-graphite px-4 sm:px-6"
    >
      <GraphiteLightningFx seed="b" />
      <AmbientBackground variant="section" />

      {!reduceMotion && (
        <>
          <motion.div
            className="pointer-events-none absolute -left-20 top-1/4 h-56 w-56 rounded-full bg-white/[0.03] blur-3xl"
            aria-hidden
            animate={{ x: [0, 24, 0], y: [0, -16, 0], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="pointer-events-none absolute -right-16 bottom-1/4 h-48 w-48 rounded-full bg-white/[0.025] blur-3xl"
            aria-hidden
            animate={{ x: [0, -20, 0], y: [0, 12, 0], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          />
        </>
      )}

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.65, ease: MOTION_EASE }}
        >
          <SectionHeader
            align="center"
            className="mb-8 sm:mb-10"
            eyebrow="Experiencia"
            title={BRAND_COPY.experienceTitle}
            description={BRAND_COPY.experienceIntro}
          />
        </motion.div>

        <WhyUsTimeline count={pillars.length} />

        <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {pillars.map((reason, index) => (
            <WhyUsPillar key={reason.title} reason={reason} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
