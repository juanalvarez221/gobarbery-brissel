export type LoyaltyRank = 'bronze' | 'silver' | 'gold';

export const LOYALTY_CONFIG = {
  /** Mínimo de visitas en 12 meses para beneficios cumpleaños */
  birthdayMinVisits12m: 6,
  /** Horizonte de reserva por rango (días) */
  bookingHorizonDays: {
    bronze: 14,
    silver: 14,
    gold: 30,
  } as Record<LoyaltyRank, number>,
  /** Umbral puntualidad para restringir viernes/sábado */
  punctualityHighDemandMin: 60,
  /** Rangos por visitas en ~6 meses (simplificado con visitsLast12Months) */
  rankThresholds: {
    silver: 6,
    gold: 12,
  },
  punctualityForGold: 80,
  /** Minutos para confirmar oferta de lista de espera */
  waitlistOfferMinutes: Number(process.env.WAITLIST_OFFER_MINUTES ?? 5),
  /** Puntos al llegar a tiempo / penalización por retraso */
  punctualityOnTimeBonus: 2,
  punctualityLatePenalty: 8,
} as const;

export function rankBonus(rank: LoyaltyRank): number {
  if (rank === 'gold') return 50;
  if (rank === 'silver') return 25;
  return 0;
}

export function computeWaitlistPriority(params: {
  punctualityScore: number;
  visitsLast12Months: number;
  loyaltyRank: LoyaltyRank;
}): number {
  return (
    params.punctualityScore +
    params.visitsLast12Months * 5 +
    rankBonus(params.loyaltyRank)
  );
}

export function resolveRankFromStats(
  visitsLast12Months: number,
  punctualityScore: number,
): LoyaltyRank {
  if (
    visitsLast12Months >= LOYALTY_CONFIG.rankThresholds.gold &&
    punctualityScore >= LOYALTY_CONFIG.punctualityForGold
  ) {
    return 'gold';
  }
  if (visitsLast12Months >= LOYALTY_CONFIG.rankThresholds.silver) {
    return 'silver';
  }
  return 'bronze';
}
