'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE, viewportOnce } from '@/lib/motion-presets';
import { cn } from '@/lib/utils';

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
  y?: number;
  as?: 'div' | 'section' | 'article';
};

export function Reveal({
  children,
  className,
  delay = 0,
  immediate = false,
  y = 16,
  as = 'div',
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as];

  if (reduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Component
      className={cn(className)}
      initial={{ opacity: 1, y: immediate ? 0 : y * 0.35 }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : { whileInView: { opacity: 1, y: 0 }, viewport: viewportOnce })}
      transition={{ duration: 0.65, delay, ease: MOTION_EASE }}
    >
      {children}
    </Component>
  );
}
