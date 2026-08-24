import { existsSync, readFileSync } from 'fs';
import { resolve } from 'path';
import { eq } from 'drizzle-orm';
import { FALLBACK_PRODUCTS } from '@/lib/products-catalog';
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
    process.env[key] = value;
  }
}

loadEnvLocal();

const SEED_PRODUCTS = FALLBACK_PRODUCTS.map(
  ({ id: _id, specs: _specs, ...product }) => product,
);

async function seed() {
  if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL no está definida');
    process.exit(1);
  }

  const db = getDb();

  for (const product of SEED_PRODUCTS) {
    const existing = await db.query.products.findFirst({
      where: eq(schema.products.slug, product.slug),
    });

    if (existing) {
      await db.update(schema.products).set(product).where(eq(schema.products.id, existing.id));
    } else {
      await db.insert(schema.products).values(product);
    }
  }

  console.log('✅ Seed Brissel completado');
  console.log(`   Productos: ${SEED_PRODUCTS.length}`);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
