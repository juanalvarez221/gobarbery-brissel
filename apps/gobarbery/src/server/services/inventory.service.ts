import { and, eq } from 'drizzle-orm';
import { getDb } from '@/server/db';
import {
  inventoryMovements,
  products,
  supplies,
} from '@/server/db/schema';

export async function deductSupplyForCompletedService(serviceCompletedBy?: string) {
  const db = getDb();
  const activeSupplies = await db.query.supplies.findMany({
    where: eq(supplies.isActive, true),
  });

  const alerts: string[] = [];

  for (const supply of activeSupplies) {
    const qty = supply.unitsPerService ?? 1;
    const newStock = Math.max(0, supply.stock - qty);

    await db.update(supplies).set({ stock: newStock }).where(eq(supplies.id, supply.id));

    await db.insert(inventoryMovements).values({
      movementType: 'service_use',
      supplyId: supply.id,
      quantity: -qty,
      note: 'Consumo automático al completar cita',
      recordedBy: serviceCompletedBy ?? 'system',
    });

    if (newStock <= supply.lowStockThreshold) {
      alerts.push(`Insumo bajo: ${supply.name} (${newStock} ${supply.unit})`);
    }
  }

  return { alerts };
}

export async function recordProductSale(params: {
  productId: string;
  quantity: number;
  recordedBy?: string;
}) {
  const db = getDb();
  const product = await db.query.products.findFirst({
    where: eq(products.id, params.productId),
  });
  if (!product) throw new Error('Producto no encontrado');

  const newStock = Math.max(0, product.stock - params.quantity);
  await db.update(products).set({ stock: newStock }).where(eq(products.id, product.id));

  await db.insert(inventoryMovements).values({
    movementType: 'sale',
    productId: product.id,
    quantity: -params.quantity,
    recordedBy: params.recordedBy ?? 'admin',
  });

  return { product, newStock, lowStock: newStock <= product.lowStockThreshold };
}

export async function recordWaste(params: {
  productId?: string;
  supplyId?: string;
  quantity: number;
  note: string;
  recordedBy?: string;
}) {
  const db = getDb();

  if (params.productId) {
    const product = await db.query.products.findFirst({
      where: eq(products.id, params.productId),
    });
    if (!product) throw new Error('Producto no encontrado');
    const newStock = Math.max(0, product.stock - params.quantity);
    await db.update(products).set({ stock: newStock }).where(eq(products.id, product.id));
  }

  if (params.supplyId) {
    const supply = await db.query.supplies.findFirst({
      where: eq(supplies.id, params.supplyId),
    });
    if (!supply) throw new Error('Insumo no encontrado');
    const newStock = Math.max(0, supply.stock - params.quantity);
    await db.update(supplies).set({ stock: newStock }).where(eq(supplies.id, supply.id));
  }

  await db.insert(inventoryMovements).values({
    movementType: 'waste',
    productId: params.productId ?? null,
    supplyId: params.supplyId ?? null,
    quantity: -params.quantity,
    note: params.note,
    recordedBy: params.recordedBy ?? 'admin',
  });
}

export async function getLowStockAlerts() {
  const db = getDb();
  const lowProducts = await db.query.products.findMany({
    where: and(eq(products.isActive, true)),
  });
  const lowSupplies = await db.query.supplies.findMany({
    where: eq(supplies.isActive, true),
  });

  return {
    products: lowProducts.filter((p) => p.stock <= p.lowStockThreshold),
    supplies: lowSupplies.filter((s) => s.stock <= s.lowStockThreshold),
  };
}

export async function listInventorySummary() {
  const db = getDb();
  const [allProducts, allSupplies, recentMovements] = await Promise.all([
    db.query.products.findMany({ where: eq(products.isActive, true) }),
    db.query.supplies.findMany({ where: eq(supplies.isActive, true) }),
    db.query.inventoryMovements.findMany({ limit: 20 }),
  ]);

  return { products: allProducts, supplies: allSupplies, recentMovements };
}
