'use client';

import { useState } from 'react';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { GoldButton } from '@/components/shared/GoldButton';
import { trpc } from '@/lib/trpc/client';

export default function VentasAdminPage() {
  const { data: services } = trpc.services.listAll.useQuery();
  const { data: style } = trpc.sales.styleOfWeek.useQuery();
  const setStyle = trpc.sales.setStyleOfWeek.useMutation({
    onSuccess: () => window.location.reload(),
  });

  const [serviceId, setServiceId] = useState(style?.serviceId ?? '');
  const [title, setTitle] = useState(style?.title ?? '');
  const [subtitle, setSubtitle] = useState(style?.subtitle ?? '');

  return (
    <div>
      <AdminHeader
        title="Ventas y ticket promedio"
        description="Estilo de la semana, cross-selling y pre-pedido de bebidas"
      />
      <div className="card-elegant max-w-xl space-y-4 p-6">
        <p className="font-heading text-lg text-foreground">Estilo de la semana</p>
        <p className="text-muted text-sm">
          El servicio seleccionado aparece primero en el agendamiento con badge destacado.
        </p>
        <select
          value={serviceId}
          onChange={(e) => setServiceId(e.target.value)}
          className="w-full border border-border bg-carbon px-3 py-2 text-sm text-foreground"
        >
          <option value="">Seleccionar servicio</option>
          {services?.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Título promocional"
          className="w-full border border-border bg-carbon px-3 py-2 text-sm text-foreground"
        />
        <input
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          placeholder="Subtítulo opcional"
          className="w-full border border-border bg-carbon px-3 py-2 text-sm text-foreground"
        />
        <GoldButton
          type="button"
          className="px-4 py-2 text-[10px]"
          disabled={!serviceId || !title || setStyle.isPending}
          onClick={() => setStyle.mutate({ serviceId, title, subtitle })}
        >
          Publicar estilo de la semana
        </GoldButton>
      </div>
      <p className="text-muted mt-6 max-w-2xl text-sm leading-relaxed">
        Cross-selling: configura productos en inventario (categoría retail) y vincula upsells en la
        tabla product_upsells vía seed o base de datos. Se muestran al confirmar citas de barba/combo.
      </p>
    </div>
  );
}
