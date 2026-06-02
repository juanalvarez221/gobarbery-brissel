'use client';

import { GoldButton } from '@/components/shared/GoldButton';
import { formatCurrency } from '@/lib/utils';

type Props = {
  offer: {
    pitchText: string;
    exclusivePriceCents: number;
    product: { name: string };
    brandLabel?: string | null;
  };
  onAccept: () => void;
  onDecline: () => void;
};

export function CrossSellModal({ offer, onAccept, onDecline }: Props) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div
        className="w-full max-w-md border border-gold/30 bg-surface-raised p-8 shadow-elevated"
        role="dialog"
        aria-modal="true"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-gold-light">
          Exclusivo en tu cita
        </p>
        <h2 className="font-heading mt-3 text-2xl text-foreground">Mejora tu experiencia</h2>
        <p className="text-muted mt-4 text-sm leading-relaxed">{offer.pitchText}</p>
        <p className="font-mono mt-4 text-lg text-foreground">
          {formatCurrency(offer.exclusivePriceCents, 'es-CO', 'COP')}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <GoldButton type="button" className="flex-1 px-4 py-2.5 text-[10px]" onClick={onAccept}>
            Sí, agregar a mi cita
          </GoldButton>
          <GoldButton
            type="button"
            variant="outline"
            className="flex-1 px-4 py-2.5 text-[10px]"
            onClick={onDecline}
          >
            No gracias
          </GoldButton>
        </div>
      </div>
    </div>
  );
}
