import { z } from 'zod';

export const barberAdminSchema = z.object({
  name: z.string().min(2).max(100),
  bio: z.string().max(500).optional(),
  specialties: z.array(z.string()).default([]),
  photoUrl: z.string().url().optional().or(z.literal('')),
  instagramUrl: z.string().url().optional().or(z.literal('')),
  order: z.number().int().min(0).default(0),
});

export const barberUpdateSchema = barberAdminSchema.partial().extend({
  id: z.string().uuid(),
  isActive: z.boolean().optional(),
});

export const serviceAdminSchema = z.object({
  name: z.string().min(2).max(100),
  description: z.string().max(500).optional(),
  durationMinutes: z.number().int().min(5).max(480),
  pricePesos: z.number().positive(),
  category: z.string().max(50).optional(),
  imageUrl: z.string().url().optional().or(z.literal('')),
  isPopular: z.boolean().optional(),
});

export const serviceUpdateSchema = serviceAdminSchema.partial().extend({
  id: z.string().uuid(),
  isActive: z.boolean().optional(),
});

export const appointmentStatusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(['pending', 'confirmed', 'completed', 'cancelled', 'no_show', 'rescheduled']),
  reason: z.string().max(200).optional(),
});
