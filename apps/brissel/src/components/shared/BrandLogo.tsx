import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@repo/utils';

type BrandLogoProps = {
  href?: string;
  linked?: boolean;
  className?: string;
  variant?: 'header' | 'hero' | 'footer';
};

/** Transparent brand mark — ivory on clear (no baked background). */
const LOGO_PATH = '/brand/brissel-logo.png';
const LOGO_WIDTH = 977;
const LOGO_HEIGHT = 624;

const VARIANT = {
  header: {
    sizes: '(max-width: 640px) 108px, 128px',
    className: 'h-10 w-auto sm:h-11',
    priority: true,
  },
  hero: {
    sizes: '(max-width: 640px) 140px, 168px',
    className: 'h-auto w-[8.75rem] sm:w-[10.5rem]',
    priority: true,
  },
  footer: {
    sizes: '(max-width: 640px) 160px, 200px',
    className: 'mx-auto h-auto w-[10rem] sm:w-[12.5rem]',
    priority: false,
  },
} as const;

function LogoMark({
  variant,
  className,
}: {
  variant: keyof typeof VARIANT;
  className?: string;
}) {
  const config = VARIANT[variant];

  return (
    <Image
      src={LOGO_PATH}
      alt="Brissel Joyería"
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      priority={config.priority}
      sizes={config.sizes}
      className={cn(config.className, className)}
    />
  );
}

export function BrandLogo({
  href = '/',
  linked = true,
  className,
  variant = 'header',
}: BrandLogoProps) {
  const content = <LogoMark variant={variant} />;

  if (!linked) {
    return <div className={cn('inline-flex items-center', className)}>{content}</div>;
  }

  return (
    <Link
      href={href}
      className={cn(
        'inline-flex shrink-0 items-center transition-opacity duration-feedback ease-editorial hover:opacity-90 focus-visible:outline-offset-4',
        className,
      )}
      aria-label="Brissel Joyería — inicio"
    >
      {content}
    </Link>
  );
}

export { LOGO_PATH, LOGO_WIDTH, LOGO_HEIGHT };
