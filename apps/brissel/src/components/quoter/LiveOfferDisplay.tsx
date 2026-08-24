'use client';

import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { formatCurrency } from '@repo/utils';
import { BRISSel_EASE, DURATION, registerGsapPlugins } from '@/lib/gsap/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@repo/utils';

type Props = {
  amount: number | null;
  loading?: boolean;
  error?: boolean;
  label?: string;
  sublabel?: string;
  className?: string;
  size?: 'md' | 'lg';
};

export function LiveOfferDisplay({
  amount,
  loading,
  error,
  label = 'Oferta estimada Brissel',
  sublabel,
  className,
  size = 'lg',
}: Props) {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLParagraphElement>(null);
  const displayAmount = useRef(amount ?? 0);

  useEffect(() => {
    displayAmount.current = amount ?? 0;
  }, [amount]);

  useGSAP(
    () => {
      registerGsapPlugins();
      const el = valueRef.current;
      if (!el || amount == null || reducedMotion) {
        if (el && amount != null) el.textContent = formatCurrency(amount, 'es-CO', 'COP');
        return;
      }

      const obj = { val: displayAmount.current };
      gsap.to(obj, {
        val: amount,
        duration: DURATION.editorial,
        ease: BRISSel_EASE,
        onUpdate: () => {
          el.textContent = formatCurrency(Math.round(obj.val), 'es-CO', 'COP');
        },
        overwrite: 'auto',
      });
      displayAmount.current = amount;
    },
    { scope: rootRef, dependencies: [amount, reducedMotion] },
  );

  return (
    <div
      ref={rootRef}
      className={cn(
        'border border-champagne/35 bg-champagne/[0.05] px-5 py-6 sm:px-6 sm:py-7',
        className,
      )}
    >
      <p className="ui-label text-champagne/90">{label}</p>

      {loading && amount == null ? (
        <p className="price-display mt-3 text-2xl text-pearl">Calculando…</p>
      ) : error ? (
        <p className="mt-3 font-body text-sm text-red-300/90">
          No pudimos obtener la cotización. Revisa tu conexión.
        </p>
      ) : amount == null ? (
        <p className="mt-3 font-body text-sm font-light text-pearl">
          Indica ley y peso para ver la estimación.
        </p>
      ) : (
        <>
          <p
            ref={valueRef}
            className={cn(
              'price-display mt-3 text-ivory',
              size === 'lg' ? 'text-3xl sm:text-4xl md:text-5xl' : 'text-2xl sm:text-3xl',
            )}
          >
            {formatCurrency(amount, 'es-CO', 'COP')}
          </p>
          {sublabel ? (
            <p className="mt-3 font-body text-xs font-light text-pearl sm:text-sm">{sublabel}</p>
          ) : null}
        </>
      )}
    </div>
  );
}
