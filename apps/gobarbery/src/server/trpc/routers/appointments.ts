import { TRPCError } from '@trpc/server';
import { and, desc, eq } from 'drizzle-orm';
import { z } from 'zod';
import { getDb } from '@/server/db';
import {
  appointmentHistory,
  appointments,
  barbers,
  clients,
  services,
} from '@/server/db/schema';
import { getCancelWindowHours, getPenaltyPercentage } from '@/lib/config';
import {
  availableSlotsSchema,
  cancelAppointmentSchema,
  createAppointmentSchema,
  listByPhoneSchema,
} from '@/lib/validations/booking';
import { getAvailableSlots } from '@/server/services/availability.service';
import {
  notifyAppointmentCancelled,
  notifyAppointmentConfirmed,
  notifyPenaltyCharged,
} from '@/server/services/notifications.service';
import { deductSupplyForCompletedService } from '@/server/services/inventory.service';
import { recordVisitCompleted } from '@/server/services/loyalty.service';
import { updateClientPreferences } from '@/server/services/experience.service';
import { attachAppointmentAddons } from '@/server/services/sales.service';
import { processCancelledSlot } from '@/server/services/waitlist.service';
import { appointmentStatusSchema } from '@/lib/validations/admin';
import { protectedProcedure, publicProcedure, router } from '../trpc';

export const appointmentsRouter = router({
  getAvailableSlots: publicProcedure
    .input(availableSlotsSchema)
    .query(async ({ input }) => {
      const slots = await getAvailableSlots(input);
      return slots.map((s) => s.toISOString());
    }),

  create: publicProcedure.input(createAppointmentSchema).mutation(async ({ input }) => {
    const db = getDb();

    const service = await db.query.services.findFirst({
      where: eq(services.id, input.serviceId),
    });
    const barber = await db.query.barbers.findFirst({
      where: eq(barbers.id, input.barberId),
    });

    if (!service?.isActive || !barber?.isActive) {
      throw new TRPCError({ code: 'BAD_REQUEST', message: 'Servicio o barbero no disponible' });
    }

    const slots = await getAvailableSlots({
      barberId: input.barberId,
      serviceId: input.serviceId,
      date: input.scheduledAt.toISOString().slice(0, 10),
    });

    const requestedMs = input.scheduledAt.getTime();
    if (!slots.some((s) => Math.abs(new Date(s).getTime() - requestedMs) < 60_000)) {
      throw new TRPCError({ code: 'CONFLICT', message: 'Horario no disponible' });
    }

    let client = await db.query.clients.findFirst({
      where: eq(clients.phone, input.clientPhone),
    });

    if (!client) {
      const [created] = await db
        .insert(clients)
        .values({
          name: input.clientName,
          phone: input.clientPhone,
          email: input.clientEmail || null,
          lastAppointmentAt: input.scheduledAt,
        })
        .returning();
      client = created;
    } else {
      await db
        .update(clients)
        .set({
          name: input.clientName,
          email: input.clientEmail || client.email,
          lastAppointmentAt: input.scheduledAt,
        })
        .where(eq(clients.id, client.id));
    }

    await updateClientPreferences(client!.id, {
      preferredMusic: input.preferredMusic,
      preferredFootballTeam: input.preferredFootballTeam,
      preferredTv: input.preferredTv,
    }).catch(() => null);

    const endsAt = new Date(input.scheduledAt.getTime() + service.durationMinutes * 60 * 1000);
    const cancelHours = getCancelWindowHours();
    const cancellationDeadline = new Date(
      input.scheduledAt.getTime() - cancelHours * 60 * 60 * 1000,
    );

    const notesWithSilent = input.silentMode
      ? `[MODO SILENCIO] ${input.notes ?? ''}`.trim()
      : input.notes;

    const uuidRe =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    const drinkId =
      input.drinkProductId && uuidRe.test(input.drinkProductId) ? input.drinkProductId : null;
    const crossSellId =
      input.crossSellProductId && uuidRe.test(input.crossSellProductId)
        ? input.crossSellProductId
        : null;

    const premiumBits = [
      input.preferredMusic ? `Música: ${input.preferredMusic}` : null,
      input.preferredTowel ? `Extra: ${input.preferredTowel}` : null,
    ].filter(Boolean);

    const composedNotes = [notesWithSilent, premiumBits.length ? premiumBits.join(' · ') : null]
      .filter(Boolean)
      .join(' | ');

    const [appointment] = await db
      .insert(appointments)
      .values({
        clientId: client!.id,
        barberId: input.barberId,
        serviceId: input.serviceId,
        status: 'confirmed',
        scheduledAt: input.scheduledAt,
        endsAt,
        notes: composedNotes || null,
        silentMode: input.silentMode ?? false,
        drinkProductId: drinkId,
        cancellationDeadline,
        confirmedAt: new Date(),
      })
      .returning();

    const { addonsTotalCents } = await attachAppointmentAddons({
      appointmentId: appointment.id,
      crossSellProductId: crossSellId ?? undefined,
      drinkProductId: drinkId ?? undefined,
      recordedBy: 'client',
    }).catch(() => ({ addonsTotalCents: 0 }));

    if (addonsTotalCents > 0) {
      await db
        .update(appointments)
        .set({ addonsTotalCents })
        .where(eq(appointments.id, appointment.id));
    }

    await db.insert(appointmentHistory).values({
      appointmentId: appointment.id,
      newStatus: 'confirmed',
      changedBy: 'client',
      reason: 'Reserva creada en línea',
    });

    await notifyAppointmentConfirmed({
      appointmentId: appointment.id,
      clientName: input.clientName,
      clientPhone: input.clientPhone,
      serviceName: service.name,
      barberName: barber.name,
      scheduledAt: input.scheduledAt,
      priceCents: service.price,
    });

    return {
      appointment,
      serviceName: service.name,
      barberName: barber.name,
    };
  }),

  listByPhone: publicProcedure.input(listByPhoneSchema).query(async ({ input }) => {
    const db = getDb();
    const client = await db.query.clients.findFirst({
      where: eq(clients.phone, input.phone),
    });
    if (!client) {
      return { client: null, appointments: [] as const };
    }

    const rows = await db
      .select({
        appointment: appointments,
        serviceName: services.name,
        serviceDuration: services.durationMinutes,
        barberName: barbers.name,
        servicePrice: services.price,
      })
      .from(appointments)
      .leftJoin(services, eq(appointments.serviceId, services.id))
      .leftJoin(barbers, eq(appointments.barberId, barbers.id))
      .where(eq(appointments.clientId, client.id))
      .orderBy(desc(appointments.scheduledAt));

    return {
      client: { id: client.id, name: client.name, phone: client.phone },
      appointments: rows,
    };
  }),

  cancel: publicProcedure.input(cancelAppointmentSchema).mutation(async ({ input }) => {
    const db = getDb();

    const client = await db.query.clients.findFirst({
      where: eq(clients.phone, input.phone),
    });
    if (!client) {
      throw new TRPCError({ code: 'NOT_FOUND', message: 'Cliente no encontrado' });
    }

    const appointment = await db.query.appointments.findFirst({
      where: and(eq(appointments.id, input.appointmentId), eq(appointments.clientId, client.id)),
    });

    if (!appointment) {
      throw new TRPCError({ code: 'NOT_FOUND', message: 'Cita no encontrada' });
    }

    if (appointment.status === 'cancelled') {
      throw new TRPCError({ code: 'BAD_REQUEST', message: 'La cita ya está cancelada' });
    }

    const now = new Date();
    const hoursUntil =
      (new Date(appointment.scheduledAt).getTime() - now.getTime()) / (1000 * 60 * 60);
    const withinWindow = hoursUntil >= getCancelWindowHours();

    const service = await db.query.services.findFirst({
      where: eq(services.id, appointment.serviceId!),
    });
    const penaltyAmount = Math.round(((service?.price ?? 0) * getPenaltyPercentage()) / 100);

    if (!withinWindow && !input.confirmPenalty) {
      return {
        requiresPenalty: true,
        penaltyAmount,
        message: `Cancelación con menos de ${getCancelWindowHours()}h de anticipación. Penalización aplicable.`,
      };
    }

    const [updated] = await db
      .update(appointments)
      .set({
        status: 'cancelled',
        penaltyCharged: !withinWindow,
        penaltyAmount: !withinWindow ? penaltyAmount : null,
        updatedAt: new Date(),
      })
      .where(eq(appointments.id, appointment.id))
      .returning();

    await db.insert(appointmentHistory).values({
      appointmentId: appointment.id,
      previousStatus: appointment.status,
      newStatus: 'cancelled',
      changedBy: 'client',
      reason: withinWindow ? 'Cancelación sin costo' : 'Cancelación con penalización',
    });

    await notifyAppointmentCancelled({
      clientName: client.name,
      clientPhone: client.phone,
      serviceName: service?.name ?? 'Servicio',
      scheduledAt: new Date(appointment.scheduledAt),
      withPenalty: !withinWindow,
      penaltyAmountCents: !withinWindow ? penaltyAmount : undefined,
    });

    if (!withinWindow && penaltyAmount > 0) {
      await notifyPenaltyCharged({
        clientName: client.name,
        clientPhone: client.phone,
        penaltyAmountCents: penaltyAmount,
      });
    }

    if (appointment.barberId && appointment.scheduledAt && appointment.endsAt) {
      await processCancelledSlot({
        barberId: appointment.barberId,
        slotStart: new Date(appointment.scheduledAt),
        slotEnd: new Date(appointment.endsAt),
      }).catch(() => null);
    }

    return { requiresPenalty: false, appointment: updated };
  }),

  adminList: protectedProcedure
    .input(z.object({ limit: z.number().int().min(1).max(200).default(50) }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      const limit = input?.limit ?? 50;

      return db
        .select({
          id: appointments.id,
          status: appointments.status,
          scheduledAt: appointments.scheduledAt,
          clientName: clients.name,
          clientPhone: clients.phone,
          serviceName: services.name,
          servicePrice: services.price,
          barberName: barbers.name,
        })
        .from(appointments)
        .leftJoin(clients, eq(appointments.clientId, clients.id))
        .leftJoin(services, eq(appointments.serviceId, services.id))
        .leftJoin(barbers, eq(appointments.barberId, barbers.id))
        .orderBy(desc(appointments.scheduledAt))
        .limit(limit);
    }),

  updateStatus: protectedProcedure
    .input(appointmentStatusSchema)
    .mutation(async ({ input, ctx }) => {
      const db = getDb();

      const appointment = await db.query.appointments.findFirst({
        where: eq(appointments.id, input.id),
      });

      if (!appointment) {
        throw new TRPCError({ code: 'NOT_FOUND', message: 'Cita no encontrada' });
      }

      const [updated] = await db
        .update(appointments)
        .set({
          status: input.status,
          updatedAt: new Date(),
          ...(input.status === 'confirmed' && !appointment.confirmedAt
            ? { confirmedAt: new Date() }
            : {}),
        })
        .where(eq(appointments.id, input.id))
        .returning();

      await db.insert(appointmentHistory).values({
        appointmentId: appointment.id,
        previousStatus: appointment.status,
        newStatus: input.status,
        changedBy: ctx.session.user?.email ?? 'admin',
        reason: input.reason ?? 'Actualización desde panel admin',
      });

      if (input.status === 'cancelled' && appointment.barberId) {
        await processCancelledSlot({
          barberId: appointment.barberId,
          slotStart: new Date(appointment.scheduledAt),
          slotEnd: new Date(appointment.endsAt),
        }).catch(() => null);
      }

      if (input.status === 'completed' && appointment.clientId) {
        await recordVisitCompleted(appointment.clientId, true).catch(() => null);
        await deductSupplyForCompletedService(ctx.session.user?.email ?? undefined).catch(
          () => null,
        );
      }

      return updated;
    }),
});
