'use client';

import Link from 'next/link';
import { GobarberyBrandCluster } from '@/components/shared/GobarberyBrandCluster';
import { useBusinessConfig } from '@/hooks/useBusinessConfig';

export function Footer() {
  const { copy } = useBusinessConfig();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col gap-10 border-b border-border pb-10 sm:gap-12 sm:pb-12 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col items-center md:items-start">
            <GobarberyBrandCluster size="compact" linked />
            <p className="mt-5 max-w-sm text-center text-sm leading-body text-copy md:text-left">
              {copy.mission}
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-[10px] uppercase tracking-nav text-muted md:justify-end">
            <Link href="/#servicios" className="transition-colors hover:text-foreground">
              Servicios
            </Link>
            <Link href="/#experiencia" className="transition-colors hover:text-foreground">
              Experiencia
            </Link>
            <Link href="/#profesionales" className="transition-colors hover:text-foreground">
              Profesionales
            </Link>
            <Link href="/agendar" className="transition-colors hover:text-foreground">
              Agendar
            </Link>
            <Link href="/mis-citas" className="transition-colors hover:text-foreground">
              Mis citas
            </Link>
          </nav>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-8 text-center md:flex-row md:text-left">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} GoBarbery Barbershop
          </p>
          <p className="ui-label">{copy.footerMotto}</p>
        </div>
      </div>
    </footer>
  );
}
