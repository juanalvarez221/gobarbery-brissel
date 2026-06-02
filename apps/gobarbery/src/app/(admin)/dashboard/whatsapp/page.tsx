import { redirect } from 'next/navigation';

export default function LegacyWhatsAppRedirect() {
  redirect('/admin/whatsapp');
}
