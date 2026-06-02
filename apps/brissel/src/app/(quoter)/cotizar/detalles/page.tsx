'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MetalSelector } from '@/components/quoter/MetalSelector';
import { WeightInput } from '@/components/quoter/WeightInput';
import { BrandSeparator } from '@/components/shared/BrandSeparator';
import { trpc } from '@/lib/trpc/client';

export default function CotizarDetallesPage() {
  const router = useRouter();
  const [metalType, setMetalType] = useState('gold_18k');
  const [weightGrams, setWeightGrams] = useState(5);
  const [condition, setCondition] = useState<'excellent' | 'good' | 'fair' | 'poor'>('good');

  const estimate = trpc.quoter.estimate.useMutation({
    onSuccess: (data) => {
      sessionStorage.setItem('brissel-quote', JSON.stringify(data));
      router.push('/cotizar/resultado');
    },
  });

  return (
    <section className="mx-auto max-w-lg py-8 sm:py-12">
      <div className="section-editorial mb-10">
        <p className="ui-label text-champagne">Paso 1</p>
        <h1 className="font-display mt-3 text-2xl sm:text-3xl">Datos de tu joya</h1>
        <BrandSeparator className="mt-6" />
      </div>

      <form
        className="glass-panel space-y-6 p-6 sm:p-8"
        onSubmit={(e) => {
          e.preventDefault();
          estimate.mutate({ metalType, weightGrams, condition });
        }}
      >
        <MetalSelector value={metalType} onChange={setMetalType} />
        <WeightInput value={weightGrams} onChange={setWeightGrams} showSlider />

        <div>
          <label className="ui-label mb-2 block">Condición</label>
          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value as typeof condition)}
            className="ui-input"
          >
            <option value="excellent">Excelente</option>
            <option value="good">Buena</option>
            <option value="fair">Regular</option>
            <option value="poor">Deteriorada</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={estimate.isPending || weightGrams <= 0}
          className="btn-champagne w-full disabled:opacity-50"
        >
          {estimate.isPending ? 'Calculando…' : 'Ver cotización'}
        </button>
      </form>
    </section>
  );
}
