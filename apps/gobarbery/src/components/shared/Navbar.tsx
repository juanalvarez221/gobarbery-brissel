'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { useState, type MouseEvent } from 'react';
import { useOptionalMarketingScroll } from '@/components/marketing/MarketingChrome';
import { GobarberyBrandCluster } from '@/components/shared/GobarberyBrandCluster';
import { GoldButton } from '@/components/shared/GoldButton';
import {
  resolveMarketingSectionTheme,
  type MarketingSectionId,
} from '@/lib/marketing-section-themes';
import { cn } from '@/lib/utils';

type NavSectionLink = {
  href: string;
  label: string;
  /** Hash sin `#` en la home */
  hash: string;
  section: MarketingSectionId;
};

/** Navegación de marketing: scroll en la misma página de inicio */
const sectionLinks: NavSectionLink[] = [
  { href: '/#inicio', hash: 'inicio', section: 'hero', label: 'Inicio' },
  { href: '/#servicios', hash: 'servicios', section: 'servicios', label: 'Servicios' },
  { href: '/#experiencia', hash: 'experiencia', section: 'experiencia', label: 'Experiencia' },
  {
    href: '/#profesionales',
    hash: 'profesionales',
    section: 'profesionales',
    label: 'Profesionales',
  },
];

const NAV_OFFSET_PX = 72;

function scrollToHash(hash: string) {
  const el = document.getElementById(hash);
  if (!el) return;

  const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET_PX;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });

  if (hash === 'inicio') {
    window.history.replaceState(null, '', '/');
  } else {
    window.history.replaceState(null, '', `/#${hash}`);
  }
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const marketingScroll = useOptionalMarketingScroll();
  const isCompact = marketingScroll?.isCompact ?? false;
  const scrollProgress = marketingScroll?.scrollProgress ?? 1;
  const activeSection = marketingScroll?.activeSection ?? 'hero';
  const sectionNav = isHome ? resolveMarketingSectionTheme(activeSection).nav : null;
  const [menuOpen, setMenuOpen] = useState(false);

  const headerSurface = sectionNav
    ? isCompact
      ? sectionNav.compact
      : sectionNav.relaxed
    : isCompact
      ? 'border-border bg-background/95 shadow-sharp backdrop-blur-xl'
      : 'border-transparent bg-background/80 backdrop-blur-sm';

  const mobileMenuSurface = sectionNav?.mobileMenu ?? 'bg-background';

  const handleSectionClick = (event: MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (!isHome) {
      setMenuOpen(false);
      return;
    }

    event.preventDefault();
    setMenuOpen(false);
    scrollToHash(hash);
  };

  const isSectionActive = (section: MarketingSectionId) => isHome && activeSection === section;

  return (
    <motion.header
      className={cn(
        'fixed top-0 z-50 w-full border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-500 ease-smooth',
        headerSurface,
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
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-border text-foreground md:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="sr-only">Menú</span>
            <span className="font-mono text-sm">{menuOpen ? '×' : '≡'}</span>
          </button>

          <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Secciones">
            {sectionLinks.map((link) => {
              const active = isSectionActive(link.section);
              return (
                <Link
                  key={link.hash}
                  href={link.href}
                  onClick={(event) => handleSectionClick(event, link.hash)}
                  aria-current={active ? 'true' : undefined}
                  className={cn(
                    'text-[10px] uppercase tracking-nav transition-colors duration-200',
                    active ? 'text-foreground' : 'text-muted hover:text-copy',
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/mis-citas"
              className={cn(
                'text-[10px] uppercase tracking-nav transition-colors duration-200',
                pathname === '/mis-citas' ? 'text-foreground' : 'text-muted hover:text-copy',
              )}
            >
              Mis Citas
            </Link>
          </nav>
        </div>

        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          {/*
            Sin AnimatePresence de opacity/x: el morph lo hace layoutId.
            Visible también en mobile para que el handoff no “desaparezca”.
          */}
          {isCompact && (
            <div className="min-w-0">
              <GobarberyBrandCluster size="compact" sharedMark logoOnly showWordmark={false} />
            </div>
          )}

          <GoldButton href="/agendar" className="shrink-0 px-4 text-[10px] sm:px-5">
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
            className={cn('overflow-hidden border-t border-border md:hidden', mobileMenuSurface)}
            aria-label="Menú móvil"
          >
            <ul className="flex flex-col px-4 py-3">
              {sectionLinks.map((link) => {
                const active = isSectionActive(link.section);
                return (
                  <li key={link.hash}>
                    <Link
                      href={link.href}
                      onClick={(event) => handleSectionClick(event, link.hash)}
                      aria-current={active ? 'true' : undefined}
                      className={cn(
                        'block border-b border-border py-3.5 text-xs uppercase tracking-nav transition-colors duration-200',
                        active ? 'text-foreground' : 'text-muted',
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/mis-citas"
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    'block border-b border-border py-3.5 text-xs uppercase tracking-nav',
                    pathname === '/mis-citas' ? 'text-foreground' : 'text-muted',
                  )}
                >
                  Mis Citas
                </Link>
              </li>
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
