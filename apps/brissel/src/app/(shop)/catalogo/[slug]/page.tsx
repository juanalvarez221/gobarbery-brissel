'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { cn, formatCurrency } from '@repo/utils';
import { CATALOG_CATEGORIES } from '@/lib/catalog-categories';
import { FALLBACK_PRODUCTS } from '@/lib/products-catalog';
import { trpc } from '@/lib/trpc/client';
import { useCartStore } from '@/stores/cart-store';

export default function ProductoPage({ params }: { params: { slug: string } }) {
  const { data: product, isLoading } = trpc.products.bySlug.useQuery({ slug: params.slug });
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const images = useMemo(() => product?.images ?? [], [product?.images]);

  if (isLoading) {
    return <p className="p-12 font-body font-light text-pearl">Cargando…</p>;
  }
  if (!product) {
    return <p className="p-12 font-body font-light text-pearl">Producto no encontrado.</p>;
  }

  const current = images[activeImage] ?? images[0];

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto grid max-w-wide gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <div className="relative aspect-square overflow-hidden border border-[var(--brissel-border-subtle)] bg-graphite-900">
            {current?.url ? (
              <Image
                src={current.url}
                alt={current.alt || product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-mineral-texture" aria-hidden />
            )}
          </div>
          {images.length > 1 ? (
            <div className="mt-3 flex gap-3">
              {images.map((image, index) => (
                <button
                  key={`${image.url}-${index}`}
                  type="button"
                  aria-label={`Ver imagen ${index + 1}`}
                  aria-pressed={activeImage === index}
                  onClick={() => setActiveImage(index)}
                  className={cn(
                    'relative h-20 w-20 overflow-hidden border transition-colors duration-feedback',
                    activeImage === index
                      ? 'border-platinum'
                      : 'border-[var(--brissel-border-subtle)] hover:border-[var(--brissel-border-strong)]',
                  )}
                >
                  <Image src={image.url} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex flex-col justify-center">
          <p className="font-ui text-label uppercase tracking-luxury text-silver">
            {CATALOG_CATEGORIES.find((c) => c.id === product.category)?.label ?? product.category}
          </p>
          <h1 className="font-display mt-3 text-display-lg font-black text-ivory">{product.name}</h1>
          <p className="price-display mt-4 text-2xl text-champagne">
            {product.price > 0
              ? formatCurrency(product.price, 'es-CO', 'COP')
              : 'Consultar precio'}
          </p>
          {product.description ? (
            <p className="mt-6 max-w-lg font-body font-light leading-relaxed text-pearl">
              {product.description}
            </p>
          ) : null}

          {(() => {
            const specs =
              'specs' in product && product.specs
                ? product.specs
                : FALLBACK_PRODUCTS.find((p) => p.slug === product.slug)?.specs;
            if (!specs) return null;
            return (
              <dl className="mt-8 grid max-w-lg gap-3 border border-[var(--brissel-border-subtle)] bg-graphite-800/40 p-5 sm:grid-cols-2">
                {(
                  [
                    ['Tejido', specs.tejido],
                    ['Acabado', specs.acabado],
                    ['Cierre', specs.cierre],
                    ['Estilo', specs.estilo],
                    ['Material', specs.material],
                  ] as const
                ).map(([label, value]) => (
                  <div key={label}>
                    <dt className="ui-label text-silver">{label}</dt>
                    <dd className="mt-1 font-body text-body-sm font-light text-ivory">{value}</dd>
                  </div>
                ))}
              </dl>
            );
          })()}

          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                addItem({
                  productId: product.id,
                  name: product.name,
                  slug: product.slug,
                  price: product.price,
                  imageUrl: current?.url,
                });
                setAdded(true);
              }}
              className="btn-primary"
            >
              {added ? 'Añadido' : 'Añadir al carrito'}
            </button>
            {added ? (
              <Link href="/carrito" className="btn-secondary">
                Ver carrito
              </Link>
            ) : (
              <Link href="/catalogo?categoria=fabricantes" className="btn-secondary">
                Fabricar a medida
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
