import { z } from 'zod';

export const createAppointmentSchema = z.object({
  serviceId: z.string().uuid(),
  barberId: z.string().uuid(),
  scheduledAt: z.coerce.date(),
  clientName: z.string().min(2).max(100),
  clientPhone: z
    .string()
    .regex(/^\+[1-9]\d{6,14}$/, 'Teléfono en formato E.164 (+573001234567)'),
  clientEmail: z.string().email().optional().or(z.literal('')),
  notes: z.string().max(500).optional(),
  silentMode: z.boolean().optional(),
  drinkProductId: z.string().uuid().optional(),
  crossSellProductId: z.string().uuid().optional(),
  preferredMusic: z.string().max(80).optional(),
  preferredFootballTeam: z.string().max(80).optional(),
  preferredTv: z.string().max(80).optional(),
});

export const listByPhoneSchema = z.object({
  phone: z.string().regex(/^\+[1-9]\d{6,14}$/),
});

export const availableSlotsSchema = z.object({
  barberId: z.string().uuid(),
  serviceId: z.string().uuid(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export const cancelAppointmentSchema = z.object({
  appointmentId: z.string().uuid(),
  phone: z.string().regex(/^\+[1-9]\d{6,14}$/),
  confirmPenalty: z.boolean().optional(),
});
