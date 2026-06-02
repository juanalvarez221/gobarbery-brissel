'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const LOGO_SRC = {
  hero: '/branding/logo-mark-hero.png',
  compact: '/branding/logo-mark-silver.png',
} as const;

type GobarberyBrandClusterProps = {
  size?: 'hero' | 'compact';
  linked?: boolean;
  className?: string;
  logoOnly?: boolean;
  showWordmark?: boolean;
  layoutId?: string;
};

export function GobarberyBrandCluster({
  size = 'hero',
  linked = true,
  className,
  logoOnly = false,
  showWordmark = true,
  layoutId,
}: GobarberyBrandClusterProps) {
  const isHero = size === 'hero';
  const isCompact = size === 'compact';

  const logoSizes = cn(
    'relative shrink-0',
    isHero && (logoOnly ? 'h-44 w-44 sm:h-56 sm:w-56 md:h-72 md:w-72 lg:h-80 lg:w-80' : 'h-28 w-28 sm:h-36 sm:w-36'),
    isCompact && 'h-9 w-9 md:h-10 md:w-10',
  );

  const logoInner = (
    <Image
      src={isHero ? LOGO_SRC.hero : LOGO_SRC.compact}
      alt="GOBARBERY"
      fill
      priority={isHero}
      className="object-contain"
      sizes={
        isHero
          ? logoOnly
            ? '(max-width: 640px) 176px, (max-width: 1024px) 224px, 320px'
            : '(max-width: 640px) 112px, 144px'
          : '40px'
      }
    />
  );

  const logo = layoutId ? (
    <motion.div layoutId={layoutId} className={logoSizes}>
      {logoInner}
    </motion.div>
  ) : (
    <div className={logoSizes}>{logoInner}</div>
  );

  const content = (
    <div
      className={cn(
        'flex items-center',
        isHero && 'flex-col gap-5',
        isCompact && 'flex-row-reverse gap-2.5',
        className,
      )}
    >
      {logo}

      {showWordmark && !logoOnly && (
        <span
          className={cn(
            'font-display font-black uppercase leading-none tracking-brand-wide text-foreground',
            isHero ? 'text-xl sm:text-2xl md:text-3xl' : 'text-[11px] md:text-xs',
          )}
        >
          GOBARBERY
        </span>
      )}
    </div>
  );

  if (!linked) {
    return content;
  }

  return (
    <Link
      href="/"
      className="group inline-flex outline-none focus-visible:ring-2 focus-visible:ring-foreground/30"
    >
      {content}
    </Link>
  );
}
