'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { LiveOfferDisplay } from '@/components/quoter/LiveOfferDisplay';
import { QuoterBreakdown } from '@/components/quoter/QuoterBreakdown';
import { BRISSel_EASE, DURATION, registerGsapPlugins } from '@/lib/gsap/motion';
import { CONDITION_OPTIONS, GOLD_KARATS } from '@/lib/quoter-flow';
import { hasWhatsApp, whatsappHref } from '@/lib/site-contact';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useQuoterStore } from '@/stores/quoter-store';
import { formatCurrency } from '@repo/utils';

export function QuoteResultPanel() {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  const result = useQuoterStore((s) => s.result);
  const metalType = useQuoterStore((s) => s.metalType);
  const weightGrams = useQuoterStore((s) => s.weightGrams);
  const condition = useQuoterStore((s) => s.condition);
  const photos = useQuoterStore((s) => s.photos);
  const reset = useQuoterStore((s) => s.reset);

  useGSAP(
    () => {
      registerGsapPlugins();
      const root = rootRef.current;
      if (!root || reducedMotion) return;
      gsap.fromTo(
        root,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: DURATION.editorial, ease: BRISSel_EASE },
      );
    },
    { scope: rootRef, dependencies: [reducedMotion] },
  );

  if (!result) return null;

  const karatLabel = GOLD_KARATS.find((k) => k.value === metalType)?.label ?? 'Oro';
  const conditionLabel =
    CONDITION_OPTIONS.find((c) => c.value === condition)?.label ?? condition;

  const message = [
    'Hola Brissel, quiero vender mi joya.',
    `Cotización web: ${formatCurrency(result.brisselOfferCOP, 'es-CO', 'COP')}.`,
    `Oro ${karatLabel}, ${weightGrams.toFixed(2)} g, condición ${conditionLabel}.`,
    photos.length > 0 ? `Adjunté ${photos.length} foto(s) en la web.` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const waLink = whatsappHref(message);

  return (
    <div ref={rootRef} className="space-y-6">
      <LiveOfferDisplay
        amount={result.brisselOfferCOP}
        label="Oferta Brissel"
        sublabel={`Valor de mercado ajustado: ${formatCurrency(result.adjustedValueCOP, 'es-CO', 'COP')}`}
      />

      <QuoterBreakdown
        metalType={metalType}
        weightGrams={weightGrams}
        conditionLabel={conditionLabel}
        quote={result}
      />

      {photos.length > 0 ? (
        <div className="border border-[var(--brissel-border-subtle)] bg-graphite-900/40 p-4 sm:p-5">
          <p className="ui-label text-champagne/90">Fotos adjuntas</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {photos.map((photo) => (
              <li key={photo.id} className="relative aspect-square border border-[var(--brissel-border-subtle)]">
                <Image
                  src={photo.dataUrl}
                  alt={photo.name}
                  fill
                  unoptimized
                  sizes="120px"
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
          <p className="mt-3 font-body text-xs font-light text-stone">
            Las fotos se guardan en esta sesión. Compártelas también por WhatsApp al confirmar.
          </p>
        </div>
      ) : null}

      {result.metalSource ? (
        <p className="font-ui text-[0.6rem] uppercase tracking-[0.12em] text-stone">
          Fuente · {result.metalSource} · Cotización referencial · Válida 48 h
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {hasWhatsApp() && waLink ? (
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-primary text-center">
            Continuar por WhatsApp
          </a>
        ) : (
          <Link href="/contacto" className="btn-primary text-center">
            Visítanos en tienda
          </Link>
        )}
        <Link
          href="/cotizar"
          onClick={() => reset()}
          className="btn-secondary text-center"
        >
          Nueva cotización
        </Link>
      </div>
    </div>
  );
}
