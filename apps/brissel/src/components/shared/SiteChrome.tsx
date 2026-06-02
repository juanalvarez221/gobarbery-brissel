'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { MetalsTicker } from '@/components/marketing/MetalsTicker';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { BrandSeparator } from '@/components/shared/BrandSeparator';
import { CartBadge } from '@/components/shop/CartBadge';
import { cn } from '@repo/utils';

const links = [
  { href: '/catalogo', label: 'Catálogo' },
  { href: '/cotizar', label: 'Cotizar' },
  { href: '/#cotizador', label: 'Cotizador' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/contacto', label: 'Contacto' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <MetalsTicker />
      <header className="sticky top-0 z-40 border-b border-champagne/15 bg-slate-deep/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6">
          <BrandLogo imageClassName="scale-90 sm:scale-100" />

          <nav className="hidden items-center gap-6 font-accent text-[10px] uppercase tracking-luxury text-pearl-muted md:flex lg:gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'transition-colors duration-300 hover:text-champagne',
                  pathname === link.href && 'text-champagne',
                )}
              >
                {link.label}
              </Link>
            ))}
            <CartBadge />
          </nav>

          <div className="flex items-center gap-3 md:hidden">
            <CartBadge />
            <button
              type="button"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="flex h-10 w-10 items-center justify-center border border-champagne/30 text-champagne"
            >
              <span className="font-accent text-xs">{menuOpen ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-champagne/15 bg-slate-deep px-4 py-4 md:hidden">
            <div className="mx-auto flex max-w-6xl flex-col gap-3">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-accent text-[10px] uppercase tracking-luxury text-pearl-muted transition-colors hover:text-champagne"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-champagne/20 bg-slate-deep px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 text-center">
        <BrandLogo linked={false} variant="hero" imageClassName="scale-90 sm:scale-100" />
        <BrandSeparator />
        <p className="max-w-md font-body text-sm leading-relaxed text-pearl-muted">
          Joyería de autor. Colecciones exclusivas, artesanía excepcional y cotización transparente
          de metales preciosos con la confianza que merece tu patrimonio.
        </p>
        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 font-accent text-[10px] uppercase tracking-luxury text-muted">
          <Link href="/catalogo" className="transition-colors hover:text-champagne">
            Catálogo
          </Link>
          <Link href="/cotizar" className="transition-colors hover:text-champagne">
            Cotizar
          </Link>
          <Link href="/nosotros" className="transition-colors hover:text-champagne">
            Nosotros
          </Link>
          <Link href="/contacto" className="transition-colors hover:text-champagne">
            Contacto
          </Link>
        </nav>
        <p className="font-body text-xs text-muted">
          © {new Date().getFullYear()} Brissel Joyería
        </p>
      </div>
    </footer>
  );
}
