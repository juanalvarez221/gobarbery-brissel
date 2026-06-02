'use client';

import Link from 'next/link';
import { formatCurrency } from '@repo/utils';
import { useCartStore } from '@/stores/cart-store';

export function Cart() {
  const { items, removeItem, updateQuantity, total, clear } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted mb-6">Tu carrito está vacío.</p>
        <Link
          href="/catalogo"
          className="inline-block bg-champagne text-amber px-8 py-3 text-sm uppercase tracking-widest"
        >
          Ver catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {items.map((item) => (
        <div
          key={item.productId}
          className="flex items-center justify-between gap-4 border-b border-amber/10 pb-6"
        >
          <div>
            <Link href={`/catalogo/${item.slug}`} className="font-heading text-lg hover:text-champagne">
              {item.name}
            </Link>
            <p className="font-mono text-sm text-success mt-1">
              {formatCurrency(item.price)}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="number"
              min={1}
              value={item.quantity}
              onChange={(e) => updateQuantity(item.productId, Number(e.target.value))}
              className="w-16 border border-amber/20 px-2 py-1 text-center font-mono text-sm"
            />
            <button
              type="button"
              onClick={() => removeItem(item.productId)}
              className="text-muted hover:text-red-600 text-sm"
            >
              Quitar
            </button>
          </div>
        </div>
      ))}
      <div className="flex items-center justify-between pt-4">
        <p className="font-heading text-xl">Total</p>
        <p className="font-mono text-xl text-success">{formatCurrency(total())}</p>
      </div>
      <div className="flex gap-4">
        <Link
          href="/checkout"
          className="flex-1 bg-champagne text-amber text-center py-3 text-sm uppercase tracking-widest"
        >
          Ir al checkout
        </Link>
        <button
          type="button"
          onClick={clear}
          className="px-4 text-sm text-muted hover:text-ink"
        >
          Vaciar
        </button>
      </div>
    </div>
  );
}
