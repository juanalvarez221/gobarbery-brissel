'use client';

import { AdminHeader } from '@/components/admin/AdminHeader';

const ranks = [
  {
    name: 'Bronce',
    horizon: '14 días de agenda',
    rule: 'Cliente nuevo o en consolidación',
  },
  {
    name: 'Plata',
    horizon: '14 días de agenda',
    rule: '6+ visitas en 12 meses',
  },
  {
    name: 'Oro',
    horizon: '30 días de agenda',
    rule: '12+ visitas y puntualidad ≥ 80',
  },
];

export default function FidelidadAdminPage() {
  return (
    <div>
      <AdminHeader
        title="Gamificación y estatus"
        description="Sin regalar cortes — beneficios de acceso, puntualidad y horario VIP"
      />
      <div className="grid gap-4 md:grid-cols-3">
        {ranks.map((rank) => (
          <div key={rank.name} className="card-elegant p-6">
            <p className="font-heading text-2xl text-foreground">{rank.name}</p>
            <p className="text-gold-light mt-2 text-sm">{rank.horizon}</p>
            <p className="text-muted mt-3 text-sm leading-relaxed">{rank.rule}</p>
          </div>
        ))}
      </div>
      <div className="card-elegant mt-8 p-6">
        <p className="section-eyebrow mb-2">Puntualidad</p>
        <p className="text-muted text-sm leading-relaxed">
          Score 0–100. Llegadas a tiempo suman puntos; retrasos restringen reservas en viernes y
          sábados si el score cae bajo 60. El bloqueo de horario fijo VIP se configura por cliente en
          la base de datos (tabla client_vip_slots).
        </p>
      </div>
    </div>
  );
}
