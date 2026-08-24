'use client';

import { formatCurrency } from '@repo/utils';
import { METAL_PURITY } from '@/lib/quoter-formula';
import type { StoredQuoteResult } from '@/stores/quoter-store';

type Props = {
  metalType: string;
  weightGrams: number;
  conditionLabel: string;
  quote: StoredQuoteResult;
};

export function QuoterBreakdown({ metalType, weightGrams, conditionLabel, quote }: Props) {
  const purity = quote.breakdown?.purity ?? METAL_PURITY[metalType] ?? 0.75;
  const purityPct = Math.round(purity * 1000) / 10;

  return (
    <div className="border border-[var(--brissel-border-subtle)] bg-graphite-900/50">
      <div className="border-b border-[var(--brissel-border-subtle)] px-4 py-3 sm:px-5">
        <p className="ui-label text-champagne/90">Desglose transparente</p>
      </div>
      <dl className="divide-y divide-[var(--brissel-border-subtle)]">
        <div className="flex items-start justify-between gap-4 px-4 py-3 sm:px-5">
          <dt className="font-body text-sm font-light text-pearl">Peso declarado</dt>
          <dd className="price-display text-sm text-ivory">{weightGrams.toFixed(2)} g</dd>
        </div>
        <div className="flex items-start justify-between gap-4 px-4 py-3 sm:px-5">
          <dt className="font-body text-sm font-light text-pearl">Pureza efectiva</dt>
          <dd className="font-body text-sm text-ivory">{purityPct}%</dd>
        </div>
        <div className="flex items-start justify-between gap-4 px-4 py-3 sm:px-5">
          <dt className="font-body text-sm font-light text-pearl">Condición</dt>
          <dd className="font-body text-sm text-ivory">{conditionLabel}</dd>
        </div>
        {quote.breakdown ? (
          <>
            <div className="flex items-start justify-between gap-4 px-4 py-3 sm:px-5">
              <dt className="font-body text-sm font-light text-pearl">Oro spot (aprox. / g)</dt>
              <dd className="price-display text-sm text-ivory">
                {formatCurrency(quote.breakdown.pricePerGramCOP, 'es-CO', 'COP')}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-4 px-4 py-3 sm:px-5">
              <dt className="font-body text-sm font-light text-pearl">Valor metal bruto</dt>
              <dd className="price-display text-sm text-ivory">
                {formatCurrency(quote.metalValueCOP, 'es-CO', 'COP')}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-4 px-4 py-3 sm:px-5">
              <dt className="font-body text-sm font-light text-pearl">Ajuste por condición</dt>
              <dd className="price-display text-sm text-ivory">
                {formatCurrency(quote.adjustedValueCOP, 'es-CO', 'COP')}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-4 px-4 py-3 sm:px-5">
              <dt className="font-body text-sm font-light text-pearl">Factor Brissel</dt>
              <dd className="font-body text-sm text-ivory">
                {Math.round((quote.breakdown.purchaseFactor ?? 0.75) * 100)}%
              </dd>
            </div>
          </>
        ) : null}
        {quote.exchangeRateCOP ? (
          <div className="flex items-start justify-between gap-4 px-4 py-3 sm:px-5">
            <dt className="font-body text-sm font-light text-pearl">TRM referencia</dt>
            <dd className="price-display text-sm text-ivory">
              {formatCurrency(quote.exchangeRateCOP, 'es-CO', 'COP').replace(',00', '')} / USD
            </dd>
          </div>
        ) : null}
      </dl>
    </div>
  );
}
