'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useBusinessConfig } from '@/hooks/useBusinessConfig';

const adminNav = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: '◆' },
  { href: '/admin/citas', label: 'Citas', icon: '◷' },
  { href: '/admin/lista-espera', label: 'Lista espera', icon: '⚡' },
  { href: '/admin/fidelidad', label: 'Fidelidad', icon: '★' },
  { href: '/admin/cumpleanos', label: 'Cumpleaños', icon: '🎂' },
  { href: '/admin/finanzas', label: 'Finanzas', icon: '₿' },
  { href: '/admin/insights', label: 'Insights', icon: '◎' },
  { href: '/admin/ventas', label: 'Ventas', icon: '↗' },
  { href: '/admin/inventario', label: 'Inventario', icon: '▣' },
  { href: '/admin/barberos', label: 'Barberos', icon: '✂' },
  { href: '/admin/servicios', label: 'Servicios', icon: '◇' },
  { href: '/admin/whatsapp', label: 'WhatsApp', icon: '◈' },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { name } = useBusinessConfig();

  return (
    <aside className="flex w-64 flex-col border-r border-border bg-background/95">
      <div className="border-b border-border p-6">
        <p className="font-display text-xl font-black uppercase tracking-brand-wide text-foreground">
          {name}
        </p>
        <p className="ui-label mt-2">Panel Admin</p>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-4">
        {adminNav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors',
                active
                  ? 'bg-foreground font-semibold text-background'
                  : 'text-muted hover:bg-surface-raised hover:text-copy',
              )}
            >
              <span className="font-mono text-xs opacity-70">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-4">
        <Link
          href="/"
          className="text-muted hover:text-gold block text-xs transition-colors"
        >
          ← Volver al sitio
        </Link>
      </div>
    </aside>
  );
}
