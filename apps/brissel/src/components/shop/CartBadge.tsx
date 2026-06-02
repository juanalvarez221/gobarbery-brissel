'use client';

import Link from 'next/link';
import { useCartStore } from '@/stores/cart-store';

export function CartBadge() {
  const count = useCartStore((s) => s.count());

  return (
    <Link
      href="/carrito"
      className="relative font-accent text-[10px] uppercase tracking-luxury text-pearl-muted transition-colors hover:text-champagne"
    >
      Carrito
      {count > 0 && (
        <span className="absolute -right-3 -top-2 flex h-4 min-w-4 items-center justify-center border border-champagne/50 bg-champagne px-1 font-data text-[9px] font-semibold text-slate-deep">
          {count}
        </span>
      )}
    </Link>
  );
}
