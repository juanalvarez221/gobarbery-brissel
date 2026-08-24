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
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  /** ScrollTrigger start position */
  start?: string;
  /** If true, animates on mount instead of scroll */
  immediate?: boolean;
  id?: string;
};

export function Reveal({
  as: Tag = 'div',
  children,
  className,
  variant = 'fade-up',
  delay = 0,
  duration = DURATION.editorial,
  start = 'top 88%',
  immediate = false,
  id,
}: Props) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const el = ref.current;
      if (!el) return;

      if (reducedMotion) {
        setRevealVisible(el);
        return;
      }

      gsap.set(el, revealFrom(variant));

      const tweenVars: gsap.TweenVars = {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration,
        delay,
        ease: BRISSel_EASE,
        clearProps: 'transform',
      };

      if (immediate) {
        gsap.to(el, tweenVars);
        return;
      }

      gsap.to(el, {
        ...tweenVars,
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: ref, dependencies: [reducedMotion, variant, delay, duration, start, immediate] },
  );

  return (
    <Tag ref={ref} id={id} className={cn(className)}>
      {children}
    </Tag>
  );
}
