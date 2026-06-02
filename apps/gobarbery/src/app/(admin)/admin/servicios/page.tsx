import { AdminHeader } from '@/components/admin/AdminHeader';
import { ServicesManager } from '@/components/admin/ServicesManager';

export const metadata = { title: 'Servicios — Admin' };

export default function AdminServiciosPage() {
  return (
    <div>
      <AdminHeader
        title="Servicios"
        description="Define precios, duración y categorías del catálogo."
      />
      <ServicesManager />
    </div>
  );
}
