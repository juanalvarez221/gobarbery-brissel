import { AdminHeader } from '@/components/admin/AdminHeader';
import { DashboardStats } from '@/components/admin/DashboardStats';

export const metadata = {
  title: 'Dashboard Admin',
};

export default function AdminDashboardPage() {
  return (
    <div>
      <AdminHeader
        title="Dashboard"
        description="Resumen operativo de citas e ingresos."
      />
      <DashboardStats />
    </div>
  );
}
