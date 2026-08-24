export const SITE_NAV_LINKS = [
  { href: '/catalogo', label: 'Catálogo' },
  { href: '/cotizar', label: 'Cotizador' },
  { href: '/contacto', label: 'Visítanos' },
] as const;

export function isNavLinkActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}
