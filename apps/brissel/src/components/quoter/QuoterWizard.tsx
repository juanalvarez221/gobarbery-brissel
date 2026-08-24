'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { BrandSeparator } from '@/components/shared/BrandSeparator';
import { ConditionPicker } from '@/components/quoter/ConditionPicker';
import { GoldKaratsPicker } from '@/components/quoter/GoldKaratsPicker';
import { LiveOfferDisplay } from '@/components/quoter/LiveOfferDisplay';
import { PhotoUpload } from '@/components/quoter/PhotoUpload';
import { QuoterSpotPanel } from '@/components/quoter/QuoterSpotPanel';
import { QuoterStepper } from '@/components/quoter/QuoterStepper';
import { WeightInput } from '@/components/quoter/WeightInput';
import { BRISSel_EASE, DURATION, registerGsapPlugins } from '@/lib/gsap/motion';
import { CONDITION_OPTIONS, GOLD_KARATS, QUOTER_STEPS, type QuoterStepId } from '@/lib/quoter-flow';
import { formatCurrency } from '@repo/utils';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useQuoterStore } from '@/stores/quoter-store';
import { trpc } from '@/lib/trpc/client';

function stepIndex(step: QuoterStepId) {
  return QUOTER_STEPS.findIndex((s) => s.id === step);
}

export function QuoterWizard() {
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const stepPanelRef = useRef<HTMLDivElement>(null);
  const prevStep = useRef<QuoterStepId>('metal');

  const step = useQuoterStore((s) => s.step);
  const metalType = useQuoterStore((s) => s.metalType);
  const weightGrams = useQuoterStore((s) => s.weightGrams);
  const condition = useQuoterStore((s) => s.condition);
  const notes = useQuoterStore((s) => s.notes);
  const photos = useQuoterStore((s) => s.photos);
  const setStep = useQuoterStore((s) => s.setStep);
  const setMetalType = useQuoterStore((s) => s.setMetalType);
  const setWeightGrams = useQuoterStore((s) => s.setWeightGrams);
  const setCondition = useQuoterStore((s) => s.setCondition);
  const setNotes = useQuoterStore((s) => s.setNotes);
  const setResult = useQuoterStore((s) => s.setResult);

  const [debouncedWeight, setDebouncedWeight] = useState(weightGrams);

  useEffect(() => {
    const t = window.setTimeout(() => setDebouncedWeight(weightGrams), 350);
    return () => window.clearTimeout(t);
  }, [weightGrams]);

  const preview = trpc.quoter.preview.useQuery(
    { metalType, weightGrams: debouncedWeight, condition },
    {
      enabled: debouncedWeight > 0,
      refetchInterval: 60_000,
      staleTime: 30_000,
    },
  );

  const estimate = trpc.quoter.estimate.useMutation({
    onSuccess: (data) => {
      setResult({
        brisselOfferCOP: data.brisselOfferCOP,
        adjustedValueCOP: data.adjustedValueCOP,
        metalValueCOP: data.metalValueCOP,
        metalSource: data.metalSource,
        fetchedAt: data.fetchedAt?.toISOString?.() ?? String(data.fetchedAt),
        exchangeRateCOP: data.exchangeRateCOP,
        breakdown: data.breakdown,
      });
      router.push('/cotizar/resultado');
    },
  });

  useGSAP(
    () => {
      registerGsapPlugins();
      const panel = stepPanelRef.current;
      if (!panel || reducedMotion || prevStep.current === step) return;

      const direction = stepIndex(step) >= stepIndex(prevStep.current) ? 1 : -1;
      gsap.fromTo(
        panel,
        { opacity: 0, x: 14 * direction },
        { opacity: 1, x: 0, duration: DURATION.editorial, ease: BRISSel_EASE },
      );
      prevStep.current = step;
    },
    { scope: stepPanelRef, dependencies: [step, reducedMotion] },
  );

  const karatLabel = GOLD_KARATS.find((k) => k.value === metalType)?.label ?? 'Oro';
  const conditionLabel =
    CONDITION_OPTIONS.find((c) => c.value === condition)?.label ?? condition;

  const goNext = () => {
    if (step === 'metal') setStep('piece');
    else if (step === 'piece') setStep('review');
  };

  const goBack = () => {
    if (step === 'review') setStep('piece');
    else if (step === 'piece') setStep('metal');
  };

  const submitQuote = () => {
    estimate.mutate({
      metalType,
      weightGrams,
      condition,
      notes: notes.trim() || undefined,
      photoCount: photos.length,
    });
  };

  return (
    <div className="mx-auto max-w-wide">
      <header className="section-editorial mb-8 sm:mb-10">
        <p className="ui-label text-champagne">Cotizador Brissel</p>
        <h1 className="font-display mt-3 text-display-lg font-black text-ivory">
          Cotiza tu oro con referencia real
        </h1>
        <p className="mx-auto mt-4 max-w-2xl font-body text-body-md font-light text-pearl">
          Precio spot internacional, pureza y peso en gramos. Adjunta fotos para agilizar la
          evaluación presencial.
        </p>
        <BrandSeparator className="mt-8" />
      </header>

      <QuoterStepper current={step} className="mb-8 sm:mb-10" />

      <div className="mb-6 lg:hidden">
        <QuoterSpotPanel />
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div ref={stepPanelRef} className="min-w-0">
          {step === 'metal' ? (
            <div className="space-y-8 border border-[var(--brissel-border-subtle)] bg-graphite-800/80 p-5 sm:p-8">
              <GoldKaratsPicker value={metalType} onChange={setMetalType} />
              <WeightInput value={weightGrams} onChange={setWeightGrams} showSlider />

              <div className="lg:hidden">
                <LiveOfferDisplay
                  amount={preview.data?.brisselOfferCOP ?? null}
                  loading={preview.isFetching && !preview.data}
                  error={preview.isError}
                  sublabel={
                    preview.data
                      ? `Valor ajustado: ${formatCurrency(preview.data.adjustedValueCOP, 'es-CO', 'COP')}`
                      : undefined
                  }
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={goNext}
                  disabled={weightGrams <= 0}
                  className="btn-primary w-full sm:w-auto disabled:opacity-50"
                >
                  Continuar
                </button>
              </div>
            </div>
          ) : null}

          {step === 'piece' ? (
            <div className="space-y-8 border border-[var(--brissel-border-subtle)] bg-graphite-800/80 p-5 sm:p-8">
              <ConditionPicker value={condition} onChange={setCondition} />
              <PhotoUpload />

              <div>
                <label htmlFor="quoter-notes" className="ui-label mb-2 block">
                  Notas adicionales
                </label>
                <textarea
                  id="quoter-notes"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  rows={3}
                  maxLength={500}
                  placeholder="Marcas, piedras, inscripciones o historial de la pieza…"
                  className="ui-input resize-y font-body text-sm font-light"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                <button type="button" onClick={goBack} className="btn-secondary w-full sm:w-auto">
                  Atrás
                </button>
                <button type="button" onClick={goNext} className="btn-primary w-full sm:w-auto">
                  Revisar cotización
                </button>
              </div>
            </div>
          ) : null}

          {step === 'review' ? (
            <div className="space-y-6 border border-[var(--brissel-border-subtle)] bg-graphite-800/80 p-5 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="border border-[var(--brissel-border-subtle)] bg-graphite-900/50 p-4">
                  <p className="ui-label text-stone">Metal</p>
                  <p className="mt-2 font-display text-xl font-black text-ivory">Oro {karatLabel}</p>
                </div>
                <div className="border border-[var(--brissel-border-subtle)] bg-graphite-900/50 p-4">
                  <p className="ui-label text-stone">Peso</p>
                  <p className="price-display mt-2 text-xl text-ivory">{weightGrams.toFixed(2)} g</p>
                </div>
                <div className="border border-[var(--brissel-border-subtle)] bg-graphite-900/50 p-4">
                  <p className="ui-label text-stone">Condición</p>
                  <p className="mt-2 font-body text-sm text-ivory">{conditionLabel}</p>
                </div>
                <div className="border border-[var(--brissel-border-subtle)] bg-graphite-900/50 p-4">
                  <p className="ui-label text-stone">Fotos</p>
                  <p className="mt-2 font-body text-sm text-ivory">
                    {photos.length > 0 ? `${photos.length} adjunta${photos.length === 1 ? '' : 's'}` : 'Sin fotos'}
                  </p>
                </div>
              </div>

              {notes.trim() ? (
                <div className="border border-[var(--brissel-border-subtle)] bg-graphite-900/40 p-4">
                  <p className="ui-label text-stone">Notas</p>
                  <p className="mt-2 font-body text-sm font-light leading-relaxed text-pearl">{notes}</p>
                </div>
              ) : null}

              <LiveOfferDisplay
                amount={preview.data?.brisselOfferCOP ?? null}
                loading={preview.isFetching && !preview.data}
                error={preview.isError}
                sublabel="Estimación referencial · válida 48 h · sujeta a inspección física"
              />

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                <button type="button" onClick={goBack} className="btn-secondary w-full sm:w-auto">
                  Atrás
                </button>
                <button
                  type="button"
                  onClick={submitQuote}
                  disabled={estimate.isPending || weightGrams <= 0 || preview.isError}
                  className="btn-primary w-full sm:w-auto disabled:opacity-50"
                >
                  {estimate.isPending ? 'Generando cotización…' : 'Ver cotización final'}
                </button>
              </div>
            </div>
          ) : null}
        </div>

        <div className="hidden space-y-4 lg:block">
          <LiveOfferDisplay
            amount={preview.data?.brisselOfferCOP ?? null}
            loading={preview.isFetching && !preview.data}
            error={preview.isError}
            sublabel={
              preview.data
                ? `Mercado ajustado: ${formatCurrency(preview.data.adjustedValueCOP, 'es-CO', 'COP')}`
                : 'Completa metal y peso'
            }
            size="md"
          />
          <QuoterSpotPanel />
        </div>
      </div>
    </div>
  );
}
