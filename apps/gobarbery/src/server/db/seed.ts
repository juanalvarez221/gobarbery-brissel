import bcrypt from 'bcryptjs';
import { existsSync, readFileSync } from 'fs';
import { resolve } from 'path';
import { eq, notInArray } from 'drizzle-orm';
import { BUSINESS_BARBERS } from '@/lib/barbers-catalog';
import { BUSINESS_SERVICES, pesosToCents } from '@/lib/services-catalog';
import { getDb } from './index';
import * as schema from './schema';

function loadEnvLocal() {
  const envPath = resolve(process.cwd(), '.env.local');
  if (!existsSync(envPath)) return;

  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const separator = trimmed.indexOf('=');
    if (separator === -1) continue;
    const key = trimmed.slice(0, separator).trim();
    let value = trimmed.slice(separator + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key] || key === 'DATABASE_URL') process.env[key] = value;
  }
}

loadEnvLocal();

async function ensureBarberSchedule(db: ReturnType<typeof getDb>, barberId: string) {
  const schedules = await db.query.barberSchedules.findMany({
    where: eq(schema.barberSchedules.barberId, barberId),
  });

  if (schedules.length > 0) return;

  for (let day = 1; day <= 6; day++) {
    await db.insert(schema.barberSchedules).values({
      barberId,
      dayOfWeek: day,
      startTime: '09:00',
      endTime: '18:00',
    });
  }
}

async function seed() {
  if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL no está definida');
    process.exit(1);
  }

  const db = getDb();

  const catalogSlugs = BUSINESS_BARBERS.map((b) => b.slug);
  const existingBarbers = await db.query.barbers.findMany();

  for (const item of BUSINESS_BARBERS) {
    const match = existingBarbers.find((b) => b.slug === item.slug);
    const values = {
      name: item.name,
      slug: item.slug,
      bio: item.bio,
      specialties: item.specialties,
      photoUrl: item.photoUrl,
      order: item.order,
      isActive: true,
    };

    let barberId: string;
    if (match) {
      await db.update(schema.barbers).set(values).where(eq(schema.barbers.id, match.id));
      barberId = match.id;
    } else {
      const [created] = await db.insert(schema.barbers).values(values).returning();
      barberId = created.id;
    }

    await ensureBarberSchedule(db, barberId);
  }

  if (catalogSlugs.length > 0) {
    await db
      .update(schema.barbers)
      .set({ isActive: false })
      .where(notInArray(schema.barbers.slug, catalogSlugs));
  }

  const catalogNames = BUSINESS_SERVICES.map((s) => s.name);
  const existingServices = await db.query.services.findMany();

  for (const item of BUSINESS_SERVICES) {
    const match = existingServices.find((s) => s.name === item.name);
    const values = {
      name: item.name,
      description: item.description ?? null,
      durationMinutes: item.durationMinutes,
      price: pesosToCents(item.pricePesos),
      category: item.category,
      isPopular: item.isPopular ?? false,
      isActive: true,
    };

    if (match) {
      await db.update(schema.services).set(values).where(eq(schema.services.id, match.id));
    } else {
      await db.insert(schema.services).values(values);
    }
  }

  if (catalogNames.length > 0) {
    await db
      .update(schema.services)
      .set({ isActive: false })
      .where(notInArray(schema.services.name, catalogNames));
  }

  const adminEmail = process.env.ADMIN_EMAIL ?? 'admin@gobarbery.com';
  const existingAdmin = await db.query.users.findFirst({
    where: eq(schema.users.email, adminEmail),
  });

  if (!existingAdmin) {
    const adminPassword = process.env.ADMIN_PASSWORD ?? 'admin123';
    const passwordHash = await bcrypt.hash(adminPassword, 10);

    await db.insert(schema.users).values({
      email: adminEmail,
      name: 'Administrador',
      passwordHash,
      role: 'admin',
    });
  }

  const demoProducts = [
    { name: 'Cerveza premium', sku: 'BEB-001', category: 'drink' as const, priceCents: 800000, stock: 24 },
    { name: 'Agua mineral', sku: 'BEB-002', category: 'drink' as const, priceCents: 350000, stock: 30 },
    { name: 'Cera para barba', sku: 'RET-001', category: 'retail' as const, priceCents: 4500000, stock: 8 },
  ];

  for (const item of demoProducts) {
    const match = await db.query.products.findFirst({
      where: eq(schema.products.sku, item.sku),
    });
    if (!match) {
      await db.insert(schema.products).values({ ...item, isActive: true, lowStockThreshold: 5 });
    }
  }

  const demoSupplies = [
    { name: 'Cuchillas desechables', unit: 'unidad', stock: 200, unitsPerService: 1 },
    { name: 'Toallas desechables', unit: 'unidad', stock: 150, unitsPerService: 2 },
    { name: 'Gel pre afeitado', unit: 'ml', stock: 500, unitsPerService: 5 },
  ];

  for (const item of demoSupplies) {
    const match = await db.query.supplies.findFirst({
      where: eq(schema.supplies.name, item.name),
    });
    if (!match) {
      await db.insert(schema.supplies).values({ ...item, isActive: true, lowStockThreshold: 20 });
    }
  }

  const demoDrinks = [
    { name: 'Pilsen', sku: 'DRK-PILSEN-001', priceCents: pesosToCents(3_500) },
    { name: 'Águila', sku: 'DRK-AGUILA-001', priceCents: pesosToCents(3_600) },
    { name: 'Águila Light', sku: 'DRK-AGUILA-LIGHT-001', priceCents: pesosToCents(3_800) },
    { name: 'Poker', sku: 'DRK-POKER-001', priceCents: pesosToCents(3_600) },
    { name: 'Agua Cristal', sku: 'DRK-CRISTAL-001', priceCents: pesosToCents(2_500) },
  ];
  for (const drink of demoDrinks) {
    const match = await db.query.products.findFirst({
      where: eq(schema.products.sku, drink.sku),
    });
    if (!match) {
      await db.insert(schema.products).values({
        ...drink,
        category: 'drink',
        stock: 50,
        isActive: true,
        lowStockThreshold: 5,
      });
    }
  }

  const beardOil = await db.query.products.findFirst({
    where: eq(schema.products.sku, 'RET-BARBA-001'),
  });
  let beardOilId = beardOil?.id;
  if (!beardOilId) {
    const [created] = await db
      .insert(schema.products)
      .values({
        name: 'Aceite premium para barba',
        sku: 'RET-BARBA-001',
        category: 'retail',
        priceCents: pesosToCents(45_000),
        stock: 20,
        isActive: true,
        lowStockThreshold: 3,
      })
      .returning();
    beardOilId = created.id;
  }

  const existingUpsell = await db.query.productUpsells.findFirst({
    where: eq(schema.productUpsells.productId, beardOilId),
  });
  if (!existingUpsell) {
    await db.insert(schema.productUpsells).values({
      productId: beardOilId,
      brandLabel: 'GoBarbery Care',
      triggerCategories: ['Barba', 'Combo'],
      exclusivePriceCents: pesosToCents(38_000),
      pitchText:
        'Lleva el aceite premium para barba [GoBarbery Care] por un precio exclusivo agregándolo a tu cita.',
      isActive: true,
    });
  }

  const comboService = await db.query.services.findFirst({
    where: eq(schema.services.name, 'corte y barba'),
  });
  if (comboService) {
    const styleRow = await db.query.styleOfWeek.findFirst({
      where: eq(schema.styleOfWeek.serviceId, comboService.id),
    });
    if (!styleRow) {
      await db.update(schema.styleOfWeek).set({ isActive: false });
      await db.insert(schema.styleOfWeek).values({
        serviceId: comboService.id,
        title: 'Diseño de cejas + Mascarilla',
        subtitle: 'Servicio destacado de la semana',
        isActive: true,
      });
    }
  }

  console.log('✅ Seed GoBarbery completado');
  console.log(`   Barberos activos: ${BUSINESS_BARBERS.length}`);
  console.log(`   Servicios activos: ${BUSINESS_SERVICES.length}`);
  console.log(`   Admin: ${adminEmail} / ${process.env.ADMIN_PASSWORD ?? 'admin123'}`);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
