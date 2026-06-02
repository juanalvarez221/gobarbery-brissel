'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { formatCurrency } from '@repo/utils';

type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  shortDescription?: string | null;
};

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.6 }}
    >
      <Link href={`/catalogo/${product.slug}`} className="card-luxury group block">
        <div className="aspect-square bg-slate-light/40 transition-transform duration-700 group-hover:scale-[1.02]" />
        <div className="p-5">
          <h3 className="font-display text-lg">{product.name}</h3>
          {product.shortDescription && (
            <p className="mt-2 line-clamp-2 font-body text-sm text-muted">{product.shortDescription}</p>
          )}
          <p className="price-display mt-3 text-champagne">{formatCurrency(product.price, 'es-CO', 'COP')}</p>
        </div>
      </Link>
    </motion.div>
  );
}
