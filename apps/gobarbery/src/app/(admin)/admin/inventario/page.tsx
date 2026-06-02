'use client';

import { AdminHeader } from '@/components/admin/AdminHeader';
import { trpc } from '@/lib/trpc/client';

export default function InventarioAdminPage() {
  const { data, isLoading } = trpc.modules.inventorySummary.useQuery();
  const { data: alerts } = trpc.modules.inventoryLowStock.useQuery();

  return (
    <div>
      <AdminHeader
        title="Inventario"
        description="Nevera, vitrina, insumos internos, merma y alertas de stock bajo"
      />
      {alerts &&
        (alerts.products.length > 0 || alerts.supplies.length > 0) && (
          <div className="mb-6 border border-gold/30 bg-gold/10 p-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-gold-light">
              Alertas de stock
            </p>
            <ul className="text-muted mt-2 space-y-1 text-sm">
              {alerts.products.map((p) => (
                <li key={p.id}>
                  Producto: {p.name} — {p.stock} u.
                </li>
              ))}
              {alerts.supplies.map((s) => (
                <li key={s.id}>
                  Insumo: {s.name} — {s.stock} {s.unit}
                </li>
              ))}
            </ul>
          </div>
        )}
      {isLoading && <p className="text-muted text-sm">Cargando inventario…</p>}
      {data && (
        <div className="grid gap-8 lg:grid-cols-2">
          <section>
            <h2 className="font-heading mb-4 text-xl text-foreground">Productos (venta)</h2>
            <div className="space-y-2">
              {data.products.map((p) => (
                <div
                  key={p.id}
                  className="flex justify-between border border-border bg-surface-raised px-4 py-3 text-sm"
                >
                  <span className="text-foreground">{p.name}</span>
                  <span className="text-muted">{p.stock} u.</span>
                </div>
              ))}
              {!data.products.length && (
                <p className="text-muted text-sm">Sin productos registrados.</p>
              )}
            </div>
          </section>
          <section>
            <h2 className="font-heading mb-4 text-xl text-foreground">Insumos (gasto)</h2>
            <div className="space-y-2">
              {data.supplies.map((s) => (
                <div
                  key={s.id}
                  className="flex justify-between border border-border bg-surface-raised px-4 py-3 text-sm"
                >
                  <span className="text-foreground">{s.name}</span>
                  <span className="text-muted">
                    {s.stock} {s.unit}
                  </span>
                </div>
              ))}
              {!data.supplies.length && (
                <p className="text-muted text-sm">Sin insumos registrados.</p>
              )}
            </div>
            <p className="text-muted mt-4 text-xs leading-relaxed">
              Al marcar una cita como completada, se descuenta automáticamente el consumo configurado
              por servicio.
            </p>
          </section>
        </div>
      )}
    </div>
  );
}
