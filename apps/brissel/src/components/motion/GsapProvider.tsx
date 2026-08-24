'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { registerGsapPlugins, refreshScrollTriggers } from '@/lib/gsap/motion';

/**
 * Registers GSAP plugins once and refreshes ScrollTrigger on route changes.
 */
export function GsapProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    registerGsapPlugins();
  }, []);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => refreshScrollTriggers());
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  return children;
}
