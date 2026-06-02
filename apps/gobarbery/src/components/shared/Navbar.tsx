'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { useOptionalMarketingScroll } from '@/components/marketing/MarketingChrome';
import { GobarberyBrandCluster } from '@/components/shared/GobarberyBrandCluster';
import { GoldButton } from '@/components/shared/GoldButton';
import { cn } from '@/lib/utils';

const links = [
  { href: '/', label: 'Inicio' },
  { href: '/#experiencia', label: 'Experiencia' },
  { href: '/servicios', label: 'Servicios' },
  { href: '/barberos', label: 'Profesionales' },
  { href: '/agendar', label: 'Agendar' },
  { href: '/mis-citas', label: 'Mis Citas' },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const marketingScroll = useOptionalMarketingScroll();
  const isCompact = marketingScroll?.isCompact ?? false;
  const scrollProgress = marketingScroll?.scrollProgress ?? 1;
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      className={cn(
        'fixed top-0 z-50 w-full border-b backdrop-blur-md transition-all duration-500 ease-smooth',
        isCompact
          ? 'border-border bg-background/95 shadow-sharp backdrop-blur-xl'
          : 'border-transparent bg-background/80 backdrop-blur-sm',
      )}
    >
      <motion.div
        animate={{ height: isCompact ? 56 : 64 }}
        transition={{ type: 'spring', stiffness: 400, damping: 38 }}
        className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6"
      >
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-border text-foreground md:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="sr-only">Menú</span>
            <span className="font-mono text-sm">{menuOpen ? '×' : '≡'}</span>
          </button>

          <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-[10px] uppercase tracking-nav transition-colors',
                  pathname === link.href ? 'text-foreground' : 'text-muted hover:text-copy',
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <AnimatePresence mode="popLayout">
            {isCompact && (
              <motion.div
                key="nav-brand"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="hidden min-w-0 sm:block"
              >
                <GobarberyBrandCluster size="compact" layoutId="gobarbery-brand-mark" showWordmark />
              </motion.div>
            )}
          </AnimatePresence>

          <GoldButton href="/agendar" className="shrink-0 px-4 py-2.5 text-[10px] sm:px-5">
            Reservar
          </GoldButton>
        </div>
      </motion.div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <ul className="flex flex-col px-4 py-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      'block border-b border-border py-3.5 text-xs uppercase tracking-nav',
                      pathname === link.href ? 'text-foreground' : 'text-muted',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      {marketingScroll && isHome && !isCompact && (
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
          style={{ opacity: 1 - scrollProgress }}
        />
      )}
    </motion.header>
  );
}
