import { eq } from 'drizzle-orm';
import { LOYALTY_CONFIG, resolveRankFromStats, type LoyaltyRank } from '@/lib/loyalty/config';
import { getDb } from '@/server/db';
import { clients } from '@/server/db/schema';

export function getBookingHorizonDays(rank: LoyaltyRank): number {
  return LOYALTY_CONFIG.bookingHorizonDays[rank];
}

export function isHighDemandDay(date: Date): boolean {
  const day = date.getDay();
  return day === 5 || day === 6;
}

export function canBookHighDemandDay(punctualityScore: number): boolean {
  return punctualityScore >= LOYALTY_CONFIG.punctualityHighDemandMin;
}

export async function recalculateClientLoyalty(clientId: string) {
  const db = getDb();
  const client = await db.query.clients.findFirst({ where: eq(clients.id, clientId) });
  if (!client) return null;

  const rank = resolveRankFromStats(client.visitsLast12Months, client.punctualityScore);

  const [updated] = await db
    .update(clients)
    .set({ loyaltyRank: rank })
    .where(eq(clients.id, clientId))
    .returning();

  return updated;
}

export async function recordVisitCompleted(clientId: string, arrivedOnTime: boolean) {
  const db = getDb();
  const client = await db.query.clients.findFirst({ where: eq(clients.id, clientId) });
  if (!client) return null;

  let punctualityScore = client.punctualityScore;
  let lateArrivalsCount = client.lateArrivalsCount;

  if (arrivedOnTime) {
    punctualityScore = Math.min(100, punctualityScore + LOYALTY_CONFIG.punctualityOnTimeBonus);
  } else {
    punctualityScore = Math.max(0, punctualityScore - LOYALTY_CONFIG.punctualityLatePenalty);
    lateArrivalsCount += 1;
  }

  const visitsLast12Months = client.visitsLast12Months + 1;
  const totalCompletedVisits = client.totalCompletedVisits + 1;
  const loyaltyRank = resolveRankFromStats(visitsLast12Months, punctualityScore);
  const birthdayBenefitsEnabled =
    visitsLast12Months >= LOYALTY_CONFIG.birthdayMinVisits12m;

  const [updated] = await db
    .update(clients)
    .set({
      punctualityScore,
      lateArrivalsCount,
      visitsLast12Months,
      totalCompletedVisits,
      loyaltyRank,
      birthdayBenefitsEnabled,
      lastAppointmentAt: new Date(),
    })
    .where(eq(clients.id, clientId))
    .returning();

  return updated;
}

export async function getClientLoyaltyByPhone(phone: string) {
  const db = getDb();
  const client = await db.query.clients.findFirst({ where: eq(clients.phone, phone) });
  if (!client) {
    return {
      loyaltyRank: 'bronze' as LoyaltyRank,
      punctualityScore: 100,
      visitsLast12Months: 0,
      bookingHorizonDays: LOYALTY_CONFIG.bookingHorizonDays.bronze,
      canBookWeekends: true,
      birthdayBenefitsEnabled: false,
    };
  }

  return {
    loyaltyRank: client.loyaltyRank,
    punctualityScore: client.punctualityScore,
    visitsLast12Months: client.visitsLast12Months,
    bookingHorizonDays: getBookingHorizonDays(client.loyaltyRank),
    canBookWeekends: canBookHighDemandDay(client.punctualityScore),
    birthdayBenefitsEnabled: client.birthdayBenefitsEnabled,
  };
}
