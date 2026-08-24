'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef, type ElementType, type ReactNode } from 'react';
import {
  BRISSel_EASE,
  DURATION,
  registerGsapPlugins,
  revealFrom,
  setRevealVisible,
  type RevealVariant,
} from '@/lib/gsap/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@repo/utils';

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** CSS selector for stagger targets inside the group */
  childSelector?: string;
  variant?: RevealVariant;
  stagger?: number;
  duration?: number;
  start?: string;
  id?: string;
};

export function StaggerGroup({
  as: Tag = 'div',
  children,
  className,
  childSelector = '[data-stagger-item]',
  variant = 'fade-up',
  stagger = 0.07,
  duration = DURATION.editorial,
  start = 'top 85%',
  id,
}: Props) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const root = ref.current;
      if (!root) return;

      const items = root.querySelectorAll<HTMLElement>(childSelector);
      if (items.length === 0) return;

      if (reducedMotion) {
        setRevealVisible(items);
        return;
      }

      gsap.set(items, revealFrom(variant));

      gsap.to(items, {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration,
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
    { scope: ref, dependencies: [reducedMotion, childSelector, variant, stagger, duration, start] },
  );

  return (
    <Tag ref={ref} id={id} className={cn(className)}>
      {children}
    </Tag>
  );
}
