'use client';

import { useEffect, useState } from 'react';
import { useScroll, useMotionValueEvent } from 'framer-motion';

const COMPACT_THRESHOLD = 72;

export function useMarketingScroll() {
  const { scrollY } = useScroll();
  const [isCompact, setIsCompact] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsCompact(latest > COMPACT_THRESHOLD);
    setScrollProgress(Math.min(latest / 320, 1));
  });

  useEffect(() => {
    setIsCompact(window.scrollY > COMPACT_THRESHOLD);
    setScrollProgress(Math.min(window.scrollY / 320, 1));
  }, []);

  return { isCompact, scrollProgress, scrollY };
}
