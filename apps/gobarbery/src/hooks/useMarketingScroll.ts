'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useScroll, useMotionValueEvent } from 'framer-motion';
import {
  MARKETING_SECTION_ORDER,
  type MarketingSectionId,
} from '@/lib/marketing-section-themes';

/** Cuándo el logo hero cede al mark del navbar */
export const BRAND_HANDOFF_Y = 140;
/** Progreso 0→1 usado por tipografía / superficies del hero */
export const HERO_SCROLL_MAX = 420;

function detectActiveSection(): MarketingSectionId {
  if (typeof window === 'undefined') return 'hero';

  if (window.scrollY < 96) return 'hero';

  const navLine = 88;
  let active: MarketingSectionId = 'hero';

  for (const id of MARKETING_SECTION_ORDER) {
    if (id === 'hero') continue;
    const el = document.querySelector<HTMLElement>(`[data-marketing-section="${id}"]`);
    if (!el) continue;

    const { top } = el.getBoundingClientRect();
    if (top <= navLine) {
      active = id;
    }
  }

  return active;
}

export function useMarketingScroll() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const { scrollY } = useScroll();
  const [isCompact, setIsCompact] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<MarketingSectionId>('hero');

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsCompact(latest > BRAND_HANDOFF_Y);
    setScrollProgress(Math.min(latest / HERO_SCROLL_MAX, 1));
    if (isHome) {
      setActiveSection(detectActiveSection());
    }
  });

  useEffect(() => {
    const sync = () => {
      setIsCompact(window.scrollY > BRAND_HANDOFF_Y);
      setScrollProgress(Math.min(window.scrollY / HERO_SCROLL_MAX, 1));
      if (isHome) {
        setActiveSection(detectActiveSection());
      } else {
        setActiveSection('hero');
      }
    };

    sync();

    if (!isHome) return;

    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);

    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, [isHome]);

  return { isCompact, scrollProgress, scrollY, activeSection, isHome };
}
