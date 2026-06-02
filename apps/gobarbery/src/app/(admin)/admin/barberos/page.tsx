import { AdminHeader } from '@/components/admin/AdminHeader';
import { BarbersManager } from '@/components/admin/BarbersManager';

export const metadata = { title: 'Barberos — Admin' };

export default function AdminBarberosPage() {
  return (
    <div>
      <AdminHeader
        title="Barberos"
        description="Administra el equipo, especialidades y disponibilidad base."
      />
      <BarbersManager />
    </div>
  );
}
