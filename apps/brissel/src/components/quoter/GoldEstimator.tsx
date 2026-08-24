'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { MetalSelector } from '@/components/quoter/MetalSelector';
import { WeightInput } from '@/components/quoter/WeightInput';
import { BrandSeparator } from '@/components/shared/BrandSeparator';
import { formatCurrency } from '@repo/utils';
import { trpc } from '@/lib/trpc/client';

type Condition = 'excellent' | 'good' | 'fair' | 'poor';

type GoldEstimatorProps = {
  showTitle?: boolean;
  compact?: boolean;
};

export function GoldEstimator({ showTitle = true, compact = false }: GoldEstimatorProps) {
  const [metalType, setMetalType] = useState('gold_18k');
  const [weightGrams, setWeightGrams] = useState(5);
  const [condition, setCondition] = useState<Condition>('good');
  const [debouncedWeight, setDebouncedWeight] = useState(weightGrams);
  const [priceKey, setPriceKey] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedWeight(weightGrams), 400);
    return () => clearTimeout(t);
  }, [weightGrams]);

  const { data, isFetching, isError } = trpc.quoter.preview.useQuery(
    { metalType, weightGrams: debouncedWeight, condition },
    {
      enabled: debouncedWeight > 0,
      refetchInterval: 60_000,
      staleTime: 30_000,
    },
  );

  useEffect(() => {
    if (data?.brisselOfferCOP) setPriceKey((k) => k + 1);
  }, [data?.brisselOfferCOP]);

  return (
    <section
      className={compact ? '' : 'relative px-4 py-16 sm:px-6 sm:py-24'}
      id="cotizador"
    >
      <div className={compact ? '' : 'mx-auto max-w-3xl'}>
        {showTitle && (
          <div className="section-editorial mb-10 sm:mb-14">
            <p className="ui-label text-champagne/80">Cotizador inteligente</p>
            <h2 className="font-display mt-4 text-2xl font-black sm:text-3xl md:text-4xl">
              Valor en tiempo real
            </h2>
            <p className="mx-auto mt-4 max-w-lg font-body text-sm font-light leading-relaxed text-pearl-muted sm:text-base">
              Precisión matemática respaldada por cotizaciones de mercado actualizadas.
            </p>
            <BrandSeparator className="mt-8" />
          </div>
        )}

        <div className="glass-panel p-6 sm:p-10">
          <div className="space-y-6">
            <MetalSelector value={metalType} onChange={setMetalType} />
            <WeightInput value={weightGrams} onChange={setWeightGrams} showSlider />

            <div>
              <label className="ui-label mb-2 block">Condición de la pieza</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as Condition)}
                className="ui-input"
              >
                <option value="excellent">Excelente</option>
                <option value="good">Buena</option>
                <option value="fair">Regular</option>
                <option value="poor">Deteriorada</option>
              </select>
            </div>
          </div>

          <div className="mt-10 border-t border-champagne/20 pt-8">
            <p className="ui-label mb-3">Oferta estimada Brissel</p>
            <AnimatePresence mode="wait">
              <motion.div
                key={priceKey}
                initial={{ opacity: 0.6, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="rounded-sm px-4 py-6 text-center animate-price-glow"
                style={{
                  background: 'rgba(197, 160, 89, 0.06)',
                  border: '0.5px solid rgba(197, 160, 89, 0.35)',
                }}
              >
                {debouncedWeight <= 0 ? (
                  <p className="font-body text-sm text-muted">Ingresa el peso en gramos</p>
                ) : isFetching && !data ? (
                  <p className="price-display text-2xl text-pearl-muted">Calculando…</p>
                ) : isError ? (
                  <p className="font-body text-sm text-red-300/90">
                    No pudimos obtener la cotización. Intenta de nuevo.
                  </p>
                ) : data ? (
                  <>
                    <p className="price-display text-3xl text-pearl sm:text-4xl md:text-5xl">
                      {formatCurrency(data.brisselOfferCOP, 'es-CO', 'COP')}
                    </p>
                    <p className="mt-3 font-body text-xs text-muted sm:text-sm">
                      Valor de mercado ajustado:{' '}
                      <span className="font-semibold text-pearl-muted">
                        {formatCurrency(data.adjustedValueCOP, 'es-CO', 'COP')}
                      </span>
                    </p>
                    {data.metalSource && (
                      <p className="ui-label mt-4 text-[10px] text-muted/80">
                        Fuente · {data.metalSource} · Referencial 48h
                      </p>
                    )}
                  </>
                ) : null}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/cotizar" className="btn-primary w-full text-center sm:w-auto">
              Vender mi oro
            </Link>
            <Link
              href="/catalogo"
              className="btn-outline-pearl w-full text-center sm:w-auto"
            >
              Diseñar joya a medida
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
