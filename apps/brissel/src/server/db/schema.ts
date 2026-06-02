import type { Address, AIAnalysisResult, Gemstone, OrderItem, ProductImage, Dimensions } from '@repo/types';
import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  boolean,
  integer,
  jsonb,
  decimal,
  pgEnum,
} from 'drizzle-orm/pg-core';

export const metalTypeEnum = pgEnum('metal_type', [
  'gold_24k',
  'gold_22k',
  'gold_18k',
  'gold_14k',
  'gold_10k',
  'silver_999',
  'silver_925',
  'silver_800',
  'platinum_950',
  'platinum_900',
  'palladium',
]);

export const productCategoryEnum = pgEnum('product_category', [
  'rings',
  'necklaces',
  'bracelets',
  'earrings',
  'pendants',
  'watches',
  'custom',
  'sets',
]);

export const products = pgTable('products', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 200 }).notNull(),
  slug: varchar('slug', { length: 200 }).notNull().unique(),
  description: text('description'),
  shortDescription: varchar('short_description', { length: 300 }),
  category: productCategoryEnum('category').notNull(),
  metalType: metalTypeEnum('metal_type'),
  metalWeight: decimal('metal_weight', { precision: 8, scale: 2 }),
  gemstones: jsonb('gemstones').$type<Gemstone[]>().default([]),
  price: integer('price').notNull(),
  compareAtPrice: integer('compare_at_price'),
  images: jsonb('images').$type<ProductImage[]>().notNull().default([]),
  stock: integer('stock').default(0),
  isActive: boolean('is_active').default(true),
  isFeatured: boolean('is_featured').default(false),
  tags: jsonb('tags').$type<string[]>().default([]),
  weight: decimal('weight', { precision: 8, scale: 2 }),
  dimensions: jsonb('dimensions').$type<Dimensions>(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const customers = pgTable('customers', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  phone: varchar('phone', { length: 20 }),
  address: jsonb('address').$type<Address>(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const orderStatusEnum = pgEnum('order_status', [
  'pending',
  'paid',
  'processing',
  'shipped',
  'delivered',
  'cancelled',
  'refunded',
]);

export const orders = pgTable('orders', {
  id: uuid('id').defaultRandom().primaryKey(),
  orderNumber: varchar('order_number', { length: 20 }).notNull().unique(),
  customerId: uuid('customer_id').references(() => customers.id),
  status: orderStatusEnum('status').default('pending'),
  items: jsonb('items').$type<OrderItem[]>().notNull(),
  subtotal: integer('subtotal').notNull(),
  shippingCost: integer('shipping_cost').default(0),
  total: integer('total').notNull(),
  shippingAddress: jsonb('shipping_address').$type<Address>(),
  stripePaymentIntentId: text('stripe_payment_intent_id'),
  stripeCheckoutSessionId: text('stripe_checkout_session_id'),
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const quotationStatusEnum = pgEnum('quotation_status', [
  'draft',
  'pending_review',
  'approved',
  'rejected',
  'expired',
]);

export const quotations = pgTable('quotations', {
  id: uuid('id').defaultRandom().primaryKey(),
  clientName: varchar('client_name', { length: 100 }),
  clientEmail: varchar('client_email', { length: 255 }),
  clientPhone: varchar('client_phone', { length: 20 }),
  metalType: metalTypeEnum('metal_type').notNull(),
  weightGrams: decimal('weight_grams', { precision: 8, scale: 3 }).notNull(),
  purity: varchar('purity', { length: 10 }),
  condition: varchar('condition', { length: 20 }),
  hasGemstones: boolean('has_gemstones').default(false),
  gemstoneDetails: jsonb('gemstone_details'),
  jewelryType: varchar('jewelry_type', { length: 50 }),
  imageUrls: jsonb('image_urls').$type<string[]>().default([]),
  aiAnalysis: jsonb('ai_analysis').$type<AIAnalysisResult>(),
  metalPricePerGram: decimal('metal_price_per_gram', { precision: 12, scale: 4 }),
  exchangeRateCOP: decimal('exchange_rate_cop', { precision: 10, scale: 2 }),
  estimatedValueCOP: integer('estimated_value_cop'),
  brisselOfferCOP: integer('brissel_offer_cop'),
  offerBreakdown: jsonb('offer_breakdown'),
  status: quotationStatusEnum('status').default('draft'),
  validUntil: timestamp('valid_until'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const metalPricesCache = pgTable('metal_prices_cache', {
  id: uuid('id').defaultRandom().primaryKey(),
  metalSymbol: varchar('metal_symbol', { length: 10 }).notNull(),
  priceUSDPerTroyOz: decimal('price_usd_per_troy_oz', { precision: 12, scale: 4 }).notNull(),
  priceUSDPerGram: decimal('price_usd_per_gram', { precision: 12, scale: 6 }).notNull(),
  source: varchar('source', { length: 50 }),
  fetchedAt: timestamp('fetched_at').defaultNow(),
});
