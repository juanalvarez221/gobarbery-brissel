'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentType,
} from 'react';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { BrandSeparator } from '@/components/shared/BrandSeparator';
import {
  IconCatAnillos,
  IconCatAretas,
  IconCatCadenas,
  IconCatDijes,
  IconCatFabricantes,
  IconCatPulseras,
  IconCatTopos,
  IconClose,
  IconMenu,
} from '@/components/shared/BrisselIcons';
import { CartBadge } from '@/components/shop/CartBadge';
import { CATALOG_CATEGORIES, type CatalogCategoryId } from '@/lib/catalog-categories';
import { isNavLinkActive, SITE_NAV_LINKS } from '@/lib/site-nav';
import { cn } from '@repo/utils';
import { BRISSel_EASE, DURATION, registerGsapPlugins } from '@/lib/gsap/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const CATEGORY_ICONS: Record<CatalogCategoryId, ComponentType<{ className?: string }>> = {
  cadenas: IconCatCadenas,
  dijes: IconCatDijes,
  pulseras: IconCatPulseras,
  anillos: IconCatAnillos,
  aretas: IconCatAretas,
  topos: IconCatTopos,
  fabricantes: IconCatFabricantes,
};

const PRODUCT_CATEGORIES = CATALOG_CATEGORIES.filter((c) => c.id !== 'fabricantes');
const FABRICANTES = CATALOG_CATEGORIES.find((c) => c.id === 'fabricantes');

function useHeaderScroll(lockVisible: boolean) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastY.current = window.scrollY;

    const update = () => {
      const y = window.scrollY;
      const prev = lastY.current;
      const delta = y - prev;

      setScrolled(y > 8);

      if (lockVisible || y < 24) {
        setHidden(false);
      } else if (Math.abs(delta) > 6) {
        setHidden(delta > 0);
      }

      lastY.current = y;
      ticking.current = false;
    };

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [lockVisible]);

  return { scrolled, hidden };
}

function CatalogFlyout({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
}) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const active = isNavLinkActive(pathname, '/catalogo');

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenu = () => {
    clearCloseTimer();
    onOpenChange(true);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => onOpenChange(false), 120);
  };

  useEffect(() => () => clearCloseTimer(), []);

  useEffect(() => {
    onOpenChange(false);
  }, [pathname, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onOpenChange(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  useGSAP(
    () => {
      registerGsapPlugins();
      const panel = panelRef.current;
      if (!panel || reducedMotion) return;

      if (open) {
        gsap.fromTo(
          panel,
          { opacity: 0, y: -8 },
          { opacity: 1, y: 0, duration: DURATION.ui, ease: BRISSel_EASE, overwrite: 'auto' },
        );
      } else {
        gsap.to(panel, {
          opacity: 0,
          y: -6,
          duration: DURATION.feedback,
          ease: BRISSel_EASE,
          overwrite: 'auto',
        });
      }
    },
    { scope: panelRef, dependencies: [open, reducedMotion] },
  );

  return (
    <div
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
      onFocusCapture={openMenu}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          scheduleClose();
        }
      }}
    >
      <Link
        href="/catalogo"
        aria-current={active ? 'page' : undefined}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={panelId}
        className={cn(
          'nav-link relative',
          open && 'text-ivory after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:bg-champagne',
        )}
        onClick={() => onOpenChange(false)}
      >
        Catálogo
      </Link>

      <div
        id={panelId}
        ref={panelRef}
        role="menu"
        aria-label="Categorías del catálogo"
        aria-hidden={!open}
        className={cn(
          'absolute left-1/2 top-full z-overlay w-[min(100vw-2rem,34rem)] -translate-x-1/2 pt-3',
          open ? 'pointer-events-auto' : 'pointer-events-none',
          reducedMotion && !open && 'invisible opacity-0',
        )}
      >
        <div className="overflow-hidden border border-platinum/35 bg-graphite-950 shadow-modal">
          {/* Acento vivo superior */}
          <div aria-hidden className="h-0.5 bg-gradient-to-r from-champagne/20 via-champagne to-champagne/20" />

          <div className="flex items-center justify-between border-b border-[var(--brissel-border-subtle)] px-5 py-3">
            <p className="font-ui text-[0.625rem] uppercase tracking-luxury text-champagne">Colecciones</p>
            <Link
              href="/catalogo"
              className="font-ui text-[0.625rem] uppercase tracking-[0.14em] text-silver transition-colors duration-feedback hover:text-ivory"
              onClick={() => onOpenChange(false)}
            >
              Ver todas
            </Link>
          </div>

          <ul className="grid grid-cols-3 gap-2 p-3 sm:grid-cols-3 sm:gap-2.5 sm:p-4">
            {PRODUCT_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.id];
              return (
                <li key={category.id} role="none">
                  <Link
                    role="menuitem"
                    href={`/catalogo?categoria=${category.id}`}
                    className={cn(
                      'group/item relative flex min-h-[6.25rem] flex-col items-center justify-center gap-3',
                      'border border-[var(--brissel-border-subtle)] bg-graphite-900/80',
                      'outline outline-1 outline-transparent outline-offset-[-1px]',
                      'transition-[border-color,outline-color,background-color] duration-ui ease-editorial',
                      'hover:border-platinum/60 hover:bg-graphite-800 hover:outline-platinum/25',
                      'focus-visible:border-platinum focus-visible:outline-platinum focus-visible:outline-offset-2',
                    )}
                    onClick={() => onOpenChange(false)}
                  >
                    <span
                      className={cn(
                        'inline-flex h-12 w-12 items-center justify-center',
                        'border border-platinum/30 bg-graphite-950 text-platinum',
                        'transition-[border-color,background-color,color] duration-ui ease-editorial',
                        'group-hover/item:border-champagne/70 group-hover/item:bg-champagne/10 group-hover/item:text-champagne',
                      )}
                    >
                      <Icon className="h-7 w-7" />
                    </span>
                    <span className="font-ui text-[0.6875rem] uppercase tracking-[0.16em] text-pearl transition-colors duration-feedback group-hover/item:text-ivory">
                      {category.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {FABRICANTES ? (
            <div className="border-t border-[var(--brissel-border-subtle)] p-3 sm:p-4 sm:pt-0">
              <Link
                role="menuitem"
                href={`/catalogo?categoria=${FABRICANTES.id}`}
                className={cn(
                  'group/fab flex min-h-14 items-center gap-4 border border-champagne/35 bg-champagne/[0.06] px-4 py-3',
                  'transition-[border-color,background-color] duration-ui ease-editorial',
                  'hover:border-champagne/70 hover:bg-champagne/10',
                  'focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-platinum',
                )}
                onClick={() => onOpenChange(false)}
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-champagne/50 bg-graphite-950 text-champagne transition-colors duration-feedback group-hover/fab:text-ivory">
                  <IconCatFabricantes className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1 text-left">
                  <span className="block font-ui text-[0.6875rem] uppercase tracking-[0.16em] text-ivory">
                    {FABRICANTES.label}
                  </span>
                  <span className="mt-0.5 block font-ui text-[0.6rem] uppercase tracking-[0.12em] text-champagne/90">
                    A medida
                  </span>
                </span>
                <span
                  aria-hidden
                  className="font-ui text-[0.625rem] uppercase tracking-[0.14em] text-silver transition-colors duration-feedback group-hover/fab:text-champagne"
                >
                  Diseñar →
                </span>
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function MobileNav({
  open,
  onClose,
  menuButtonRef,
  panelId,
}: {
  open: boolean;
  onClose: () => void;
  menuButtonRef: React.RefObject<HTMLButtonElement | null>;
  panelId: string;
}) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [catalogOpen, setCatalogOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      setCatalogOpen(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    const first = focusable?.[0];
    const last = focusable?.[focusable.length - 1];
    first?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab' || !focusable?.length) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, menuButtonRef]);

  useGSAP(
    () => {
      registerGsapPlugins();
      const overlay = overlayRef.current;
      const panel = panelRef.current;
      if (!overlay || !panel || !open) return;

      if (reducedMotion) {
        gsap.set([overlay, panel], { opacity: 1, x: 0, clearProps: 'transform' });
        return;
      }

      gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: DURATION.ui, ease: BRISSel_EASE });
      gsap.fromTo(
        panel,
        { x: '100%' },
        { x: '0%', duration: DURATION.editorial, ease: BRISSel_EASE },
      );
    },
    { scope: overlayRef, dependencies: [open, reducedMotion] },
  );

  if (!open) return null;

  return (
    <div ref={overlayRef} className="fixed inset-0 z-overlay md:hidden" role="presentation">
      <button
        type="button"
        aria-label="Cerrar menú"
        className="absolute inset-0 bg-graphite-950/80"
        onClick={onClose}
      />
      <nav
        id={panelId}
        ref={panelRef}
        aria-label="Menú principal"
        className="absolute inset-y-0 right-0 flex w-[min(100%,20rem)] flex-col border-l border-[var(--brissel-border-subtle)] bg-graphite-950 px-6 py-8"
      >
        <div className="mb-8 flex items-center justify-between">
          <span className="font-ui text-label uppercase text-silver">Menú</span>
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center border border-[var(--brissel-border-strong)] text-ivory"
          >
            <IconClose />
          </button>
        </div>
        <ul className="flex flex-col gap-1 overflow-y-auto">
          {SITE_NAV_LINKS.map((link) => {
            if (link.href === '/catalogo') {
              return (
                <li key={link.href}>
                  <div className="flex items-center gap-1">
                    <Link
                      href={link.href}
                      onClick={onClose}
                      aria-current={isNavLinkActive(pathname, link.href) ? 'page' : undefined}
                      className="nav-link flex min-h-11 flex-1 items-center py-2"
                    >
                      {link.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={catalogOpen}
                      aria-label={catalogOpen ? 'Ocultar categorías' : 'Ver categorías'}
                      onClick={() => setCatalogOpen((v) => !v)}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--brissel-border-subtle)] text-pearl transition-colors hover:border-[var(--brissel-border-strong)] hover:text-ivory"
                    >
                      <span
                        aria-hidden
                        className={cn(
                          'block h-2 w-2 border-b border-r border-current transition-transform duration-feedback',
                          catalogOpen ? '-translate-y-px rotate-[-135deg]' : 'translate-y-[-2px] rotate-45',
                        )}
                      />
                    </button>
                  </div>
                  {catalogOpen ? (
                    <div className="mb-3 ml-1 space-y-2 border-l border-champagne/30 pl-3">
                      <ul className="grid grid-cols-2 gap-1.5">
                        {PRODUCT_CATEGORIES.map((category) => {
                          const Icon = CATEGORY_ICONS[category.id];
                          return (
                            <li key={category.id}>
                              <Link
                                href={`/catalogo?categoria=${category.id}`}
                                onClick={onClose}
                                className="flex min-h-12 items-center gap-2 border border-[var(--brissel-border-subtle)] bg-graphite-900/60 px-2.5 transition-colors hover:border-platinum/50 hover:text-ivory"
                              >
                                <Icon className="h-5 w-5 shrink-0 text-champagne" />
                                <span className="font-ui text-[0.625rem] uppercase tracking-[0.12em] text-pearl">
                                  {category.label}
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                      {FABRICANTES ? (
                        <Link
                          href={`/catalogo?categoria=${FABRICANTES.id}`}
                          onClick={onClose}
                          className="flex min-h-12 items-center gap-2.5 border border-champagne/40 bg-champagne/[0.07] px-2.5 text-champagne"
                        >
                          <IconCatFabricantes className="h-5 w-5 shrink-0" />
                          <span className="font-ui text-[0.625rem] uppercase tracking-[0.12em]">
                            {FABRICANTES.label}
                          </span>
                        </Link>
                      ) : null}
                    </div>
                  ) : null}
                </li>
              );
            }

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  aria-current={isNavLinkActive(pathname, link.href) ? 'page' : undefined}
                  className="nav-link flex min-h-11 items-center py-2"
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-auto border-t border-[var(--brissel-border-subtle)] pt-6">
          <CartBadge />
        </div>
      </nav>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [catalogFlyoutOpen, setCatalogFlyoutOpen] = useState(false);
  const lockHeader = menuOpen || catalogFlyoutOpen;
  const { scrolled, hidden } = useHeaderScroll(lockHeader);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuId = useId();
  const overHero = pathname === '/' && !scrolled;

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  const setFlyout = useCallback((next: boolean) => {
    setCatalogFlyoutOpen(next);
  }, []);

  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  useGSAP(
    () => {
      registerGsapPlugins();
      const header = headerRef.current;
      if (!header || reducedMotion) return;

      gsap.to(header, {
        y: hidden && !lockHeader ? '-100%' : '0%',
        duration: DURATION.ui,
        ease: BRISSel_EASE,
        overwrite: 'auto',
      });
    },
    { scope: headerRef, dependencies: [hidden, lockHeader, reducedMotion] },
  );

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          'sticky top-0 z-header border-b will-change-transform',
          'transition-[background-color,border-color,box-shadow,backdrop-filter] duration-ui ease-editorial',
          overHero
            ? 'border-transparent bg-transparent'
            : 'border-[var(--brissel-border-subtle)] bg-graphite-950/92 shadow-header backdrop-blur-[8px]',
          reducedMotion && hidden && !lockHeader && '-translate-y-full',
          !reducedMotion && 'translate-y-0',
        )}
      >
        <div className="mx-auto flex h-16 max-w-wide items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:px-6 lg:px-8">
          <BrandLogo variant="header" className="min-w-0" />

          <nav aria-label="Principal" className="hidden items-center gap-6 lg:gap-8 md:flex">
            {SITE_NAV_LINKS.map((link) =>
              link.href === '/catalogo' ? (
                <CatalogFlyout key={link.href} open={catalogFlyoutOpen} onOpenChange={setFlyout} />
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isNavLinkActive(pathname, link.href) ? 'page' : undefined}
                  className="nav-link"
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <CartBadge className="hidden md:inline-flex" />
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              aria-controls={menuId}
              onClick={() => setMenuOpen((open) => !open)}
              className={cn(
                'inline-flex h-11 w-11 items-center justify-center text-ivory md:hidden',
                overHero
                  ? 'border border-platinum/35 bg-graphite-950/25'
                  : 'border border-[var(--brissel-border-strong)]',
              )}
            >
              {menuOpen ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={menuOpen} onClose={closeMenu} menuButtonRef={menuButtonRef} panelId={menuId} />
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--brissel-border-subtle)] bg-graphite-950 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto flex max-w-wide flex-col items-center gap-10 text-center">
        <BrandLogo linked={false} variant="footer" />
        <BrandSeparator />
        <p className="max-w-content font-body text-body-sm font-light leading-relaxed text-pearl">
          Joyería de autor. Colecciones exclusivas, artesanía excepcional y cotización transparente
          de metales preciosos con la confianza que merece tu patrimonio.
        </p>
        <nav aria-label="Pie de página" className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {SITE_NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link">
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="font-body text-body-sm text-stone">
          © {new Date().getFullYear()} Brissel Joyería
        </p>
      </div>
    </footer>
  );
}
