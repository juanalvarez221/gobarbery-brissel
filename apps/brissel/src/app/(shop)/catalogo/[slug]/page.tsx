'use client';

import { formatCurrency } from '@repo/utils';
import { useState } from 'react';
import Link from 'next/link';
import { trpc } from '@/lib/trpc/client';
import { useCartStore } from '@/stores/cart-store';

export default function ProductoPage({ params }: { params: { slug: string } }) {
  const { data: product, isLoading } = trpc.products.bySlug.useQuery({ slug: params.slug });
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  if (isLoading) return <p className="p-12 text-muted">Cargando...</p>;
  if (!product) return <p className="p-12">Producto no encontrado.</p>;

  const imageUrl = product.images?.[0]?.url;

  return (
    <section className="py-16 px-6">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <div className="aspect-square bg-amber/5" />
        <div>
          <h1 className="font-display text-4xl">{product.name}</h1>
          <p className="font-mono text-2xl text-success mt-4">
            {formatCurrency(product.price)}
          </p>
          <p className="text-muted mt-6 leading-relaxed">{product.description}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => {
                addItem({
                  productId: product.id,
                  name: product.name,
                  slug: product.slug,
                  price: product.price,
                  imageUrl,
                });
                setAdded(true);
              }}
              className="bg-champagne text-amber px-8 py-3 text-sm uppercase tracking-widest"
            >
              {added ? 'Añadido ✓' : 'Añadir al carrito'}
            </button>
            {added && (
              <Link
                href="/carrito"
                className="border border-champagne text-champagne px-8 py-3 text-sm uppercase tracking-widest"
              >
                Ver carrito
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
