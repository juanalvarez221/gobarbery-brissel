import Image from 'next/image';
import Link from 'next/link';
import { GOBARBERY_LOGO, GOBARBERY_LOGO_MARKS, GOBARBERY_LOGO_ON_LIGHT } from '@/lib/brand-assets';
import { cn } from '@/lib/utils';

type BrandLogoProps = {
  variant?: 'mark-black' | 'mark-silver' | 'mark-hero' | 'full';
  href?: string;
  linked?: boolean;
  className?: string;
  imageClassName?: string;
};

const LOGO_SRC = {
  'mark-black': GOBARBERY_LOGO_ON_LIGHT,
  'mark-silver': GOBARBERY_LOGO_MARKS.silver,
  'mark-hero': GOBARBERY_LOGO_MARKS.hero,
  full: GOBARBERY_LOGO,
} as const;

const LOGO_SIZE = {
  'mark-black': { width: 48, height: 48 },
  'mark-silver': { width: 56, height: 56 },
  'mark-hero': { width: 208, height: 208 },
  full: { width: 280, height: 280 },
} as const;

export function BrandLogo({
  variant = 'mark-silver',
  href = '/',
  linked = true,
  className,
  imageClassName,
}: BrandLogoProps) {
  const size = LOGO_SIZE[variant];
  const image = (
    <Image
      src={LOGO_SRC[variant]}
      alt="GoBarbery Barbershop"
      width={size.width}
      height={size.height}
      priority={variant === 'mark-hero' || variant === 'full'}
      className={cn('h-auto w-auto object-contain', imageClassName)}
    />
  );

  if (!linked) {
    return <div className={className}>{image}</div>;
  }

  return (
    <Link
      href={href}
      className={cn(
        'inline-flex items-center transition-opacity duration-200 hover:opacity-90',
        className,
      )}
      aria-label="GoBarbery — inicio"
    >
      {image}
    </Link>
  );
}
