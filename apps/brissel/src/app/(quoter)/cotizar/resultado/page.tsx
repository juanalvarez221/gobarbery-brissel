'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { QuoteResult } from '@/components/quoter/QuoteResult';
import { BrandSeparator } from '@/components/shared/BrandSeparator';

type StoredQuote = {
  brisselOfferCOP: number;
  adjustedValueCOP: number;
  metalSource?: string;
};

export default function CotizarResultadoPage() {
  const [quote, setQuote] = useState<StoredQuote | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem('brissel-quote');
    if (raw) setQuote(JSON.parse(raw) as StoredQuote);
  }, []);

  if (!quote) {
    return (
      <p className="py-24 text-center font-body text-muted">
        No hay cotización.{' '}
        <Link href="/cotizar/detalles" className="text-champagne underline hover:text-champagne-light">
          Comenzar de nuevo
        </Link>
      </p>
    );
  }

  return (
    <section className="mx-auto max-w-lg py-12 sm:py-16">
      <div className="section-editorial mb-10">
        <p className="ui-label text-champagne">Resultado</p>
        <h1 className="font-display mt-3 text-2xl sm:text-3xl">Tu cotización</h1>
        <BrandSeparator className="mt-6" />
      </div>
      <QuoteResult
        brisselOfferCOP={quote.brisselOfferCOP}
        adjustedValueCOP={quote.adjustedValueCOP}
        metalSource={quote.metalSource}
      />
      <p className="mt-8 text-center font-body text-xs text-muted">
        Cotización referencial. El precio final lo determina un experto tras inspección física.
      </p>
    </section>
  );
}
