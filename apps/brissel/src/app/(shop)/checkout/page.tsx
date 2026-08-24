'use client';

import Link from 'next/link';
import { formatCurrency } from '@repo/utils';
import { useCartStore } from '@/stores/cart-store';

export default function CheckoutPage() {
  const { items, total } = useCartStore();

  if (items.length === 0) {
    return (
      <section className="py-16 px-6 text-center">
        <p className="text-muted">Tu carrito está vacío.</p>
        <Link href="/catalogo" className="text-champagne underline mt-4 inline-block">
          Volver al catálogo
        </Link>
      </section>
    );
  }

  return (
    <section className="py-16 px-6 max-w-xl mx-auto">
      <h1 className="font-display text-4xl font-black mb-8">Checkout</h1>
      <p className="text-muted text-sm mb-8">
        Integración con Stripe pendiente. Completa tus datos para continuar.
      </p>
      <form className="space-y-4">
        <input
          placeholder="Nombre completo"
          required
          className="w-full border border-amber/20 px-4 py-3 outline-none focus:border-champagne"
        />
        <input
          type="email"
          placeholder="Email"
          required
          className="w-full border border-amber/20 px-4 py-3 outline-none focus:border-champagne"
        />
        <input
          placeholder="Dirección de envío"
          required
          className="w-full border border-amber/20 px-4 py-3 outline-none focus:border-champagne"
        />
        <div className="border-t border-amber/10 pt-4 flex justify-between">
          <span className="font-heading">Total</span>
          <span className="font-mono text-success">{formatCurrency(total())}</span>
        </div>
        <button
          type="submit"
          className="w-full bg-champagne text-amber py-3 text-sm uppercase tracking-widest"
        >
          Pagar con Stripe (próximamente)
        </button>
      </form>
    </section>
  );
}
