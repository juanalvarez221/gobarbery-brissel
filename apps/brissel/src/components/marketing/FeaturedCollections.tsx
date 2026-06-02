'use client';

import Link from 'next/link';
import { formatCurrency } from '@repo/utils';
import { SectionHeader } from '@/components/marketing/SectionHeader';
import { trpc } from '@/lib/trpc/client';

const PLACEHOLDER_ITEMS = [
  { id: '1', name: 'Anillo solitaire', slug: 'anillo-solitaire', price: 2850000 },
  { id: '2', name: 'Collar perla champagne', slug: 'collar-perla', price: 4200000 },
  { id: '3', name: 'Pulsera cadena fina', slug: 'pulsera-cadena', price: 1950000 },
];

export function FeaturedCollections() {
  const { data: products, isLoading } = trpc.products.list.useQuery({ featured: true });
  const items = products?.length ? products : isLoading ? [] : PLACEHOLDER_ITEMS;

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Colecciones"
          title="Piezas destacadas"
          description="Selección curada por nuestros maestros joyeros. Cada pieza con certeza de origen y acabado impecable."
        />

        {isLoading ? (
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="card-luxury h-80 animate-pulse bg-slate-light/30" />
            ))}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((product) => (
              <Link
                key={product.id}
                href={`/catalogo/${product.slug}`}
                className="card-luxury group block overflow-hidden p-1"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-slate-light/50">
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-champagne/15 via-transparent to-slate-deep/80"
                    aria-hidden
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-4xl text-champagne/30 transition-transform duration-700 group-hover:scale-110">
                      ☉
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg">{product.name}</h3>
                  <p className="price-display mt-2 text-sm text-champagne">
                    {formatCurrency(product.price, 'es-CO', 'COP')}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-14 text-center">
          <Link href="/catalogo" className="btn-outline-pearl">
            Ver todo el catálogo
          </Link>
        </div>
      </div>
    </section>
  );
}
