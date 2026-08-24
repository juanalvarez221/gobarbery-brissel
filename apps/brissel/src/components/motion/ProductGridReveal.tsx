'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef, type ReactNode } from 'react';
import {
  BRISSel_EASE,
  DURATION,
  registerGsapPlugins,
  setRevealVisible,
} from '@/lib/gsap/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@repo/utils';

type Props = {
  children: ReactNode;
  className?: string;
  /** CSS selector for grid/list items */
  itemSelector?: string;
  stagger?: number;
  start?: string;
};

export function ProductGridReveal({
  children,
  className,
  itemSelector = '[data-product-card]',
  stagger = 0.06,
  start = 'top 90%',
}: Props) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const root = ref.current;
      if (!root) return;

      const items = root.querySelectorAll<HTMLElement>(itemSelector);
      if (items.length === 0) return;

      if (reducedMotion) {
        setRevealVisible(items);
        return;
      }

      gsap.set(items, { opacity: 0, y: 16 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: DURATION.ui,
        stagger,
        ease: BRISSel_EASE,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: root,
          start,
          once: true,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: ref, dependencies: [reducedMotion, itemSelector, stagger, start] },
  );

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
