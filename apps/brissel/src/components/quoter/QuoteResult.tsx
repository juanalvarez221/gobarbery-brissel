'use client';

import { motion } from 'framer-motion';
import { formatCurrency } from '@repo/utils';

type Props = {
  brisselOfferCOP: number;
  adjustedValueCOP: number;
  metalSource?: string;
};

export function QuoteResult({ brisselOfferCOP, adjustedValueCOP, metalSource }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-8 sm:p-10"
    >
      <p className="ui-label mb-2 text-champagne">Oferta Brissel</p>
      <p className="price-display animate-price-glow text-4xl text-pearl sm:text-5xl">
        {formatCurrency(brisselOfferCOP, 'es-CO', 'COP')}
      </p>
      <p className="mt-4 font-body text-sm text-muted">
        Valor estimado de mercado:{' '}
        <span className="font-semibold text-pearl-muted">
          {formatCurrency(adjustedValueCOP, 'es-CO', 'COP')}
        </span>
      </p>
      {metalSource && (
        <p className="ui-label mt-6 text-[10px]">
          Fuente · {metalSource} · Cotización referencial · Válida 48h
        </p>
      )}
      <a
        href="https://wa.me/"
        className="btn-champagne mt-8 inline-block"
      >
        Contactar a Brissel
      </a>
    </motion.div>
  );
}
