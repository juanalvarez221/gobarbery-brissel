'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { QuoteResultPanel } from '@/components/quoter/QuoteResultPanel';
import { BrandSeparator } from '@/components/shared/BrandSeparator';
import { useQuoterStore } from '@/stores/quoter-store';

export default function CotizarResultadoPage() {
  const result = useQuoterStore((s) => s.result);
  const metalType = useQuoterStore((s) => s.metalType);
  const setResult = useQuoterStore((s) => s.setResult);

  useEffect(() => {
    if (result) return;
    const legacy = sessionStorage.getItem('brissel-quote');
    if (!legacy) return;

    try {
      const parsed = JSON.parse(legacy) as {
        brisselOfferCOP: number;
        adjustedValueCOP: number;
        metalSource?: string;
      };
      setResult({
        brisselOfferCOP: parsed.brisselOfferCOP,
        adjustedValueCOP: parsed.adjustedValueCOP,
        metalValueCOP: parsed.adjustedValueCOP,
        metalSource: parsed.metalSource,
      });
      sessionStorage.removeItem('brissel-quote');
    } catch {
      /* ignore malformed legacy payload */
    }
  }, [result, setResult]);

  if (!result) {
    return (
      <section className="mx-auto max-w-lg py-16 text-center">
        <p className="font-body font-light text-pearl">No hay cotización activa.</p>
        <Link href="/cotizar" className="btn-primary mt-6 inline-flex">
          Comenzar cotización
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-2xl py-8 sm:py-12">
      <header className="section-editorial mb-8 sm:mb-10">
        <p className="ui-label text-champagne">Resultado</p>
        <h1 className="font-display mt-3 text-display-lg font-black text-ivory">
          Tu cotización de oro
        </h1>
        <p className="mx-auto mt-4 max-w-lg font-body text-body-sm font-light text-pearl">
          Referencia calculada con precio spot de oro ({metalType.replace('gold_', '').toUpperCase()}),
          pureza y condición declaradas.
        </p>
        <BrandSeparator className="mt-8" />
      </header>

      <QuoteResultPanel />

      <p className="mt-8 text-center font-body text-xs font-light text-stone">
        Cotización referencial. El valor final lo confirma un experto tras pesaje e inspección
        física en tienda.
      </p>
    </section>
  );
}
