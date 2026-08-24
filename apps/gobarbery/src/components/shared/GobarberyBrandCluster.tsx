'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { GOBARBERY_BRAND_LAYOUT_ID, GOBARBERY_LOGO } from '@/lib/brand-assets';
import { cn } from '@/lib/utils';

type GobarberyBrandClusterProps = {
  size?: 'hero' | 'compact';
  linked?: boolean;
  className?: string;
  logoOnly?: boolean;
  showWordmark?: boolean;
  /** Si true, este mark es el destino del morph de scroll (navbar) */
  sharedMark?: boolean;
};

const LAYOUT_SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 34,
  mass: 0.85,
};

export function GobarberyBrandCluster({
  size = 'hero',
  linked = true,
  className,
  logoOnly = false,
  showWordmark = true,
  sharedMark = false,
}: GobarberyBrandClusterProps) {
  const isHero = size === 'hero';
  const isCompact = size === 'compact';

  const logoSizes = cn(
    'relative shrink-0',
    isHero &&
      (logoOnly
        ? 'h-40 w-52 sm:h-52 sm:w-72 md:h-64 md:w-[22rem] lg:h-72 lg:w-[26rem]'
        : 'h-24 w-32 sm:h-32 sm:w-44'),
    isCompact && 'h-8 w-11 md:h-9 md:w-12',
  );

  const logoInner = (
    <Image
      src={GOBARBERY_LOGO}
      alt="GOBARBERY"
      fill
      priority={isHero || sharedMark}
      className="object-contain object-center drop-shadow-[0_0_18px_rgba(255,255,255,0.22)]"
      sizes={
        isHero
          ? logoOnly
            ? '(max-width: 640px) 208px, (max-width: 1024px) 288px, 416px'
            : '(max-width: 640px) 128px, 176px'
          : '48px'
      }
    />
  );

  const logo = sharedMark ? (
    <motion.div
      layoutId={GOBARBERY_BRAND_LAYOUT_ID}
      transition={LAYOUT_SPRING}
      className={logoSizes}
    >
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
        isCompact && !logoOnly && 'flex-row-reverse gap-2.5',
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
      className="group inline-flex outline-none transition-opacity duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-foreground/30"
      aria-label="GoBarbery — inicio"
    >
      {content}
    </Link>
  );
}
