'use client';

import Link from 'next/link';
import { IconCart } from '@/components/shared/BrisselIcons';
import { useCartStore } from '@/stores/cart-store';
import { cn } from '@repo/utils';

type CartBadgeProps = {
  className?: string;
};

export function CartBadge({ className }: CartBadgeProps) {
  const count = useCartStore((s) => s.count());
  const label = count > 0 ? `Carrito, ${count} ${count === 1 ? 'artículo' : 'artículos'}` : 'Carrito';

  return (
    <Link
      href="/carrito"
      aria-label={label}
      className={cn(
        'relative inline-flex h-11 w-11 items-center justify-center text-pearl transition-colors duration-feedback hover:text-ivory',
        className,
      )}
    >
      <IconCart />
      {count > 0 ? (
        <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center border border-[var(--brissel-border-strong)] bg-champagne px-1 font-data text-[0.5625rem] font-semibold tabular-nums text-graphite-950">
          {count > 99 ? '99+' : count}
        </span>
      ) : null}
    </Link>
  );
}
