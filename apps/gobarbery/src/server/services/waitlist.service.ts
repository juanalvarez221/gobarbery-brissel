import { and, asc, desc, eq, gt, inArray, lt } from 'drizzle-orm';
import { LOYALTY_CONFIG, computeWaitlistPriority } from '@/lib/loyalty/config';
import { getDb } from '@/server/db';
import {
  clients,
  services,
  waitlistEntries,
  waitlistOffers,
} from '@/server/db/schema';
import { sendWhatsAppMessage, isWhatsAppConfigured } from './whatsapp.service';

const ACTIVE_WAITLIST = ['active', 'offered'] as const;

export async function joinWaitlist(params: {
  clientPhone: string;
  clientName: string;
  barberId: string;
  serviceId: string;
  preferredDate: string;
}) {
  const db = getDb();

  const service = await db.query.services.findFirst({
    where: eq(services.id, params.serviceId),
  });
  if (!service) throw new Error('Servicio no encontrado');

  let client = await db.query.clients.findFirst({
    where: eq(clients.phone, params.clientPhone),
  });

  if (!client) {
    const [created] = await db
      .insert(clients)
      .values({ name: params.clientName, phone: params.clientPhone })
      .returning();
    client = created;
  }

  const existing = await db.query.waitlistEntries.findFirst({
    where: and(
      eq(waitlistEntries.clientId, client.id),
      eq(waitlistEntries.barberId, params.barberId),
      eq(waitlistEntries.preferredDate, params.preferredDate),
      inArray(waitlistEntries.status, [...ACTIVE_WAITLIST]),
    ),
  });

  if (existing) {
    return { entry: existing, alreadyRegistered: true };
  }

  const priorityScore = computeWaitlistPriority({
    punctualityScore: client.punctualityScore,
    visitsLast12Months: client.visitsLast12Months,
    loyaltyRank: client.loyaltyRank,
  });

  const [entry] = await db
    .insert(waitlistEntries)
    .values({
      clientId: client.id,
      barberId: params.barberId,
      serviceId: params.serviceId,
      preferredDate: params.preferredDate,
      requiredMinutes: service.durationMinutes,
      priorityScore,
      status: 'active',
    })
    .returning();

  return { entry, alreadyRegistered: false };
}

/** Match dinámico: solo clientes cuyo servicio cabe en el bloque liberado */
export async function processCancelledSlot(params: {
  barberId: string;
  slotStart: Date;
  slotEnd: Date;
}) {
  const db = getDb();
  const dateStr = params.slotStart.toISOString().slice(0, 10);
  const slotMinutes = Math.round(
    (params.slotEnd.getTime() - params.slotStart.getTime()) / 60_000,
  );

  const candidates = await db
    .select({
      entry: waitlistEntries,
      client: clients,
    })
    .from(waitlistEntries)
    .innerJoin(clients, eq(waitlistEntries.clientId, clients.id))
    .where(
      and(
        eq(waitlistEntries.barberId, params.barberId),
        eq(waitlistEntries.preferredDate, dateStr),
        eq(waitlistEntries.status, 'active'),
      ),
    )
    .orderBy(desc(waitlistEntries.priorityScore), asc(waitlistEntries.createdAt));

  const match = candidates.find((row) => row.entry.requiredMinutes <= slotMinutes);
  if (!match) return { offered: false as const };

  const expiresAt = new Date(
    Date.now() + LOYALTY_CONFIG.waitlistOfferMinutes * 60 * 1000,
  );

  const [offer] = await db
    .insert(waitlistOffers)
    .values({
      waitlistEntryId: match.entry.id,
      barberId: params.barberId,
      slotStart: params.slotStart,
      slotEnd: params.slotEnd,
      expiresAt,
      status: 'pending',
      notifiedAt: new Date(),
    })
    .returning();

  await db
    .update(waitlistEntries)
    .set({ status: 'offered' })
    .where(eq(waitlistEntries.id, match.entry.id));

  if (isWhatsAppConfigured()) {
    const timeLabel = params.slotStart.toLocaleTimeString('es-CO', {
      hour: '2-digit',
      minute: '2-digit',
    });
    const body = `⚡ GoBarbery — Se liberó un cupo hoy a las ${timeLabel}. Tienes ${LOYALTY_CONFIG.waitlistOfferMinutes} minutos para confirmar en la app o respondiendo CONFIRMAR.`;
    await sendWhatsAppMessage(match.client.phone, body).catch(() => null);
  }

  return { offered: true as const, offer, clientPhone: match.client.phone };
}

export async function acceptWaitlistOffer(offerId: string, clientPhone: string) {
  const db = getDb();
  const now = new Date();

  const client = await db.query.clients.findFirst({
    where: eq(clients.phone, clientPhone),
  });
  if (!client) throw new Error('Cliente no encontrado');

  const offer = await db.query.waitlistOffers.findFirst({
    where: eq(waitlistOffers.id, offerId),
  });
  if (!offer || offer.status !== 'pending') {
    throw new Error('Oferta no válida');
  }
  if (offer.expiresAt < now) {
    await db.update(waitlistOffers).set({ status: 'expired' }).where(eq(waitlistOffers.id, offerId));
    throw new Error('La oferta expiró');
  }

  const entry = await db.query.waitlistEntries.findFirst({
    where: eq(waitlistEntries.id, offer.waitlistEntryId),
  });
  if (!entry || entry.clientId !== client.id) {
    throw new Error('Oferta no corresponde a este cliente');
  }

  await db.update(waitlistOffers).set({ status: 'accepted' }).where(eq(waitlistOffers.id, offerId));
  await db
    .update(waitlistEntries)
    .set({ status: 'assigned' })
    .where(eq(waitlistEntries.id, entry.id));

  return {
    barberId: offer.barberId,
    serviceId: entry.serviceId,
    scheduledAt: offer.slotStart,
  };
}

/** Pasa al siguiente en lista si expira el temporizador */
export async function expirePendingOffers() {
  const db = getDb();
  const now = new Date();

  const expired = await db.query.waitlistOffers.findMany({
    where: and(eq(waitlistOffers.status, 'pending'), lt(waitlistOffers.expiresAt, now)),
  });

  for (const offer of expired) {
    await db.update(waitlistOffers).set({ status: 'expired' }).where(eq(waitlistOffers.id, offer.id));
    await db
      .update(waitlistEntries)
      .set({ status: 'active' })
      .where(eq(waitlistEntries.id, offer.waitlistEntryId));

    await processCancelledSlot({
      barberId: offer.barberId,
      slotStart: offer.slotStart,
      slotEnd: offer.slotEnd,
    });
  }

  return { processed: expired.length };
}

export async function listWaitlistAdmin(limit = 50) {
  const db = getDb();
  return db.query.waitlistEntries.findMany({
    orderBy: [desc(waitlistEntries.priorityScore), desc(waitlistEntries.createdAt)],
    limit,
  });
}
