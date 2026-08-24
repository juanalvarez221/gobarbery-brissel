'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { GoldButton } from '@/components/shared/GoldButton';
import {
  bookingStepHref,
  canContinueFromStep,
  continueBlockMessage,
  type BookingStep,
} from '@/lib/booking-flow';
import { useBookingStore } from '@/stores/booking-store';

type Props = {
  step: BookingStep;
  backHref?: string;
  backLabel?: string;
};

export function BookingStepNav({ step, backHref, backLabel = 'Volver' }: Props) {
  const router = useRouter();
  const store = useBookingStore();
  const state = {
    clientName: store.clientName,
    clientPhone: store.clientPhone,
    clientEmail: store.clientEmail,
    serviceId: store.serviceId,
    barberId: store.barberId,
    scheduledAt: store.scheduledAt,
  };

  const nextHref = step < 5 ? bookingStepHref((step + 1) as BookingStep) : bookingStepHref(5);
  const blockMessage = continueBlockMessage(step, state);
  const canContinue = canContinueFromStep(step, state);

  return (
    <>
      {/* Desktop / tablet inline nav */}
      <div className="mt-8 hidden flex-row items-center justify-between gap-3 sm:flex">
        {backHref ? (
          <Link
            href={backHref}
            className="inline-flex min-h-11 cursor-pointer items-center px-1 text-sm text-muted transition-colors hover:text-foreground"
          >
            ← {backLabel}
          </Link>
        ) : (
          <span />
        )}

        <div className="flex flex-col items-end gap-2">
          {blockMessage && step > 1 && (
            <p className="text-xs text-muted" role="status">
              {blockMessage}
            </p>
          )}
          <GoldButton
            type="button"
            disabled={!canContinue}
            className="min-w-[10rem] px-8"
            onClick={() => {
              if (!canContinue) return;
              router.push(nextHref);
            }}
          >
            Continuar
          </GoldButton>
        </div>
      </div>

      {/* Mobile sticky action bar — always reachable, never covers mid-form when scrolled past */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pt-3 backdrop-blur-xl sm:hidden"
        style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      >
        {blockMessage && step > 1 && (
          <p className="mb-2 text-center text-[11px] text-muted" role="status">
            {blockMessage}
          </p>
        )}
        <div className="mx-auto flex max-w-lg items-center gap-3">
          {backHref ? (
            <Link
              href={backHref}
              className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center px-2 text-sm text-muted transition-colors hover:text-foreground"
            >
              ← {backLabel}
            </Link>
          ) : null}
          <GoldButton
            type="button"
            disabled={!canContinue}
            className="min-h-11 flex-1"
            onClick={() => {
              if (!canContinue) return;
              router.push(nextHref);
            }}
          >
            Continuar
          </GoldButton>
        </div>
      </div>
    </>
  );
}
