import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  boolean,
  integer,
  jsonb,
  time,
  pgEnum,
} from 'drizzle-orm/pg-core';

export const loyaltyRankEnum = pgEnum('loyalty_rank', ['bronze', 'silver', 'gold']);

export const clients = pgTable('clients', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  phone: varchar('phone', { length: 20 }).notNull().unique(),
  email: varchar('email', { length: 255 }).unique(),
  loyaltyRank: loyaltyRankEnum('loyalty_rank').default('bronze').notNull(),
  punctualityScore: integer('punctuality_score').default(100).notNull(),
  visitsLast12Months: integer('visits_last_12_months').default(0).notNull(),
  totalCompletedVisits: integer('total_completed_visits').default(0).notNull(),
  lateArrivalsCount: integer('late_arrivals_count').default(0).notNull(),
  birthday: varchar('birthday', { length: 10 }),
  birthdayBenefitsEnabled: boolean('birthday_benefits_enabled').default(false).notNull(),
  preferredMusic: varchar('preferred_music', { length: 80 }),
  preferredFootballTeam: varchar('preferred_football_team', { length: 80 }),
  preferredTv: varchar('preferred_tv', { length: 80 }),
  lastAppointmentAt: timestamp('last_appointment_at'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const barbers = pgTable('barbers', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  slug: varchar('slug', { length: 100 }).notNull().unique(),
  bio: text('bio'),
  specialties: jsonb('specialties').$type<string[]>().default([]),
  photoUrl: text('photo_url'),
  instagramUrl: text('instagram_url'),
  isActive: boolean('is_active').default(true),
  order: integer('order').default(0),
});

export const services = pgTable('services', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description'),
  durationMinutes: integer('duration_minutes').notNull(),
  price: integer('price').notNull(),
  category: varchar('category', { length: 50 }),
  imageUrl: text('image_url'),
  isPopular: boolean('is_popular').default(false),
  isActive: boolean('is_active').default(true),
});

export const barberSchedules = pgTable('barber_schedules', {
  id: uuid('id').defaultRandom().primaryKey(),
  barberId: uuid('barber_id')
    .references(() => barbers.id, { onDelete: 'cascade' })
    .notNull(),
  dayOfWeek: integer('day_of_week').notNull(),
  startTime: time('start_time').notNull(),
  endTime: time('end_time').notNull(),
});

export const barberBlockedSlots = pgTable('barber_blocked_slots', {
  id: uuid('id').defaultRandom().primaryKey(),
  barberId: uuid('barber_id')
    .references(() => barbers.id, { onDelete: 'cascade' })
    .notNull(),
  startAt: timestamp('start_at').notNull(),
  endAt: timestamp('end_at').notNull(),
  reason: text('reason'),
});

export const appointmentStatusEnum = pgEnum('appointment_status', [
  'pending',
  'confirmed',
  'completed',
  'cancelled',
  'no_show',
  'rescheduled',
]);

export const appointments = pgTable('appointments', {
  id: uuid('id').defaultRandom().primaryKey(),
  clientId: uuid('client_id').references(() => clients.id),
  barberId: uuid('barber_id').references(() => barbers.id),
  serviceId: uuid('service_id').references(() => services.id),
  status: appointmentStatusEnum('status').default('pending'),
  scheduledAt: timestamp('scheduled_at').notNull(),
  endsAt: timestamp('ends_at').notNull(),
  notes: text('notes'),
  cancellationDeadline: timestamp('cancellation_deadline').notNull(),
  penaltyCharged: boolean('penalty_charged').default(false),
  penaltyAmount: integer('penalty_amount'),
  stripePaymentIntentId: text('stripe_payment_intent_id'),
  whatsappMessageId: text('whatsapp_message_id'),
  whatsappReminder24hAt: timestamp('whatsapp_reminder_24h_at'),
  whatsappReminder2hAt: timestamp('whatsapp_reminder_2h_at'),
  confirmedAt: timestamp('confirmed_at'),
  silentMode: boolean('silent_mode').default(false).notNull(),
  drinkProductId: uuid('drink_product_id'),
  addonsTotalCents: integer('addons_total_cents').default(0).notNull(),
  satisfactionRequestedAt: timestamp('satisfaction_requested_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const appointmentAddonTypeEnum = pgEnum('appointment_addon_type', [
  'cross_sell',
  'drink_prepay',
]);

export const appointmentAddons = pgTable('appointment_addons', {
  id: uuid('id').defaultRandom().primaryKey(),
  appointmentId: uuid('appointment_id')
    .references(() => appointments.id, { onDelete: 'cascade' })
    .notNull(),
  productId: uuid('product_id')
    .references(() => products.id)
    .notNull(),
  addonType: appointmentAddonTypeEnum('addon_type').notNull(),
  quantity: integer('quantity').default(1).notNull(),
  unitPriceCents: integer('unit_price_cents').notNull(),
  productName: varchar('product_name', { length: 120 }).notNull(),
});

/** Estilo de la semana — un servicio destacado */
export const styleOfWeek = pgTable('style_of_week', {
  id: uuid('id').defaultRandom().primaryKey(),
  serviceId: uuid('service_id')
    .references(() => services.id, { onDelete: 'cascade' })
    .notNull(),
  title: varchar('title', { length: 160 }).notNull(),
  subtitle: text('subtitle'),
  isActive: boolean('is_active').default(true).notNull(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

/** Upsell de producto ligado a servicios/categorías */
export const productUpsells = pgTable('product_upsells', {
  id: uuid('id').defaultRandom().primaryKey(),
  productId: uuid('product_id')
    .references(() => products.id, { onDelete: 'cascade' })
    .notNull(),
  brandLabel: varchar('brand_label', { length: 80 }),
  triggerCategories: jsonb('trigger_categories').$type<string[]>().default([]),
  exclusivePriceCents: integer('exclusive_price_cents'),
  pitchText: text('pitch_text'),
  isActive: boolean('is_active').default(true).notNull(),
});

export const satisfactionSurveys = pgTable('satisfaction_surveys', {
  id: uuid('id').defaultRandom().primaryKey(),
  appointmentId: uuid('appointment_id')
    .references(() => appointments.id, { onDelete: 'cascade' })
    .notNull()
    .unique(),
  clientId: uuid('client_id').references(() => clients.id),
  rating: integer('rating'),
  comment: text('comment'),
  adminAlerted: boolean('admin_alerted').default(false).notNull(),
  requestedAt: timestamp('requested_at').defaultNow(),
  respondedAt: timestamp('responded_at'),
});

export const userRoleEnum = pgEnum('user_role', ['staff', 'admin', 'super-admin']);

export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 100 }).notNull(),
  passwordHash: text('password_hash').notNull(),
  role: userRoleEnum('role').default('admin').notNull(),
  barberId: uuid('barber_id').references(() => barbers.id),
  createdAt: timestamp('created_at').defaultNow(),
});

export const appointmentHistory = pgTable('appointment_history', {
  id: uuid('id').defaultRandom().primaryKey(),
  appointmentId: uuid('appointment_id').references(() => appointments.id),
  previousStatus: appointmentStatusEnum('previous_status'),
  newStatus: appointmentStatusEnum('new_status').notNull(),
  changedBy: text('changed_by'),
  reason: text('reason'),
  createdAt: timestamp('created_at').defaultNow(),
});

/** Lista de espera — día lleno */
export const waitlistStatusEnum = pgEnum('waitlist_status', [
  'active',
  'offered',
  'assigned',
  'expired',
  'cancelled',
]);

export const waitlistEntries = pgTable('waitlist_entries', {
  id: uuid('id').defaultRandom().primaryKey(),
  clientId: uuid('client_id')
    .references(() => clients.id, { onDelete: 'cascade' })
    .notNull(),
  barberId: uuid('barber_id')
    .references(() => barbers.id, { onDelete: 'cascade' })
    .notNull(),
  serviceId: uuid('service_id')
    .references(() => services.id, { onDelete: 'cascade' })
    .notNull(),
  preferredDate: varchar('preferred_date', { length: 10 }).notNull(),
  requiredMinutes: integer('required_minutes').notNull(),
  priorityScore: integer('priority_score').default(0).notNull(),
  status: waitlistStatusEnum('status').default('active').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const waitlistOfferStatusEnum = pgEnum('waitlist_offer_status', [
  'pending',
  'accepted',
  'expired',
  'skipped',
]);

export const waitlistOffers = pgTable('waitlist_offers', {
  id: uuid('id').defaultRandom().primaryKey(),
  waitlistEntryId: uuid('waitlist_entry_id')
    .references(() => waitlistEntries.id, { onDelete: 'cascade' })
    .notNull(),
  barberId: uuid('barber_id')
    .references(() => barbers.id)
    .notNull(),
  slotStart: timestamp('slot_start').notNull(),
  slotEnd: timestamp('slot_end').notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  status: waitlistOfferStatusEnum('status').default('pending').notNull(),
  notifiedAt: timestamp('notified_at'),
  createdAt: timestamp('created_at').defaultNow(),
});

/** Horario fijo VIP (suscripción) */
export const clientVipSlots = pgTable('client_vip_slots', {
  id: uuid('id').defaultRandom().primaryKey(),
  clientId: uuid('client_id')
    .references(() => clients.id, { onDelete: 'cascade' })
    .notNull(),
  barberId: uuid('barber_id')
    .references(() => barbers.id, { onDelete: 'cascade' })
    .notNull(),
  dayOfWeek: integer('day_of_week').notNull(),
  slotTime: time('slot_time').notNull(),
  maintenanceFeeCents: integer('maintenance_fee_cents').default(0).notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

/** Beneficios cumpleaños en cita */
export const birthdaySessions = pgTable('birthday_sessions', {
  id: uuid('id').defaultRandom().primaryKey(),
  appointmentId: uuid('appointment_id')
    .references(() => appointments.id, { onDelete: 'cascade' })
    .notNull(),
  clientId: uuid('client_id')
    .references(() => clients.id)
    .notNull(),
  drinkQrCode: varchar('drink_qr_code', { length: 64 }).unique(),
  drinkRedeemed: boolean('drink_redeemed').default(false).notNull(),
  lateCancelWaiverUsed: boolean('late_cancel_waiver_used').default(false).notNull(),
  upgradeServiceName: varchar('upgrade_service_name', { length: 120 }),
  upgradeAppliedAt: timestamp('upgrade_applied_at'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const productCategoryEnum = pgEnum('product_category', [
  'drink',
  'retail',
  'other',
]);

export const products = pgTable('products', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 120 }).notNull(),
  sku: varchar('sku', { length: 64 }).unique(),
  barcode: varchar('barcode', { length: 64 }),
  category: productCategoryEnum('category').default('retail').notNull(),
  priceCents: integer('price_cents').notNull(),
  stock: integer('stock').default(0).notNull(),
  lowStockThreshold: integer('low_stock_threshold').default(5).notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const supplies = pgTable('supplies', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 120 }).notNull(),
  unit: varchar('unit', { length: 32 }).default('unidad').notNull(),
  stock: integer('stock').default(0).notNull(),
  lowStockThreshold: integer('low_stock_threshold').default(10).notNull(),
  unitsPerService: integer('units_per_service').default(1).notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const inventoryMovementTypeEnum = pgEnum('inventory_movement_type', [
  'sale',
  'service_use',
  'waste',
  'restock',
  'adjustment',
]);

export const inventoryMovements = pgTable('inventory_movements', {
  id: uuid('id').defaultRandom().primaryKey(),
  movementType: inventoryMovementTypeEnum('movement_type').notNull(),
  productId: uuid('product_id').references(() => products.id),
  supplyId: uuid('supply_id').references(() => supplies.id),
  quantity: integer('quantity').notNull(),
  note: text('note'),
  recordedBy: text('recorded_by'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const barberCommissions = pgTable('barber_commissions', {
  id: uuid('id').defaultRandom().primaryKey(),
  barberId: uuid('barber_id')
    .references(() => barbers.id, { onDelete: 'cascade' })
    .notNull()
    .unique(),
  servicePercent: integer('service_percent').default(50).notNull(),
  productPercent: integer('product_percent').default(10).notNull(),
  updatedAt: timestamp('updated_at').defaultNow(),
});
