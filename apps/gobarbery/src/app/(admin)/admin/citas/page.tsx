import { AdminHeader } from '@/components/admin/AdminHeader';
import { AppointmentsManager } from '@/components/admin/AppointmentsManager';

export const metadata = { title: 'Citas — Admin' };

export default function AdminCitasPage() {
  return (
    <div>
      <AdminHeader
        title="Citas"
        description="Gestiona el estado de las reservas y la agenda del negocio."
      />
      <AppointmentsManager />
    </div>
  );
}
