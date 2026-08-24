import type { ReactNode } from 'react';

/** Banderas SVG simples — visibles en Windows (sin emoji) */

type FlagProps = { className?: string; title?: string };

function FlagFrame({
  className,
  title,
  children,
}: FlagProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={className}
      role="img"
      aria-label={title}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <rect width="24" height="16" fill="#1a1a1a" />
      {children}
      <rect
        width="24"
        height="16"
        fill="none"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="0.5"
      />
    </svg>
  );
}

export function CountryFlag({ iso, className }: { iso: string; className?: string }) {
  switch (iso) {
    case 'CO':
      return (
        <FlagFrame className={className} title="Colombia">
          <rect width="24" height="8" y="0" fill="#FCD116" />
          <rect width="24" height="4" y="8" fill="#003893" />
          <rect width="24" height="4" y="12" fill="#CE1126" />
        </FlagFrame>
      );
    case 'US':
      return (
        <FlagFrame className={className} title="Estados Unidos">
          <rect width="24" height="16" fill="#B22234" />
          <rect y="1.23" width="24" height="1.23" fill="#fff" />
          <rect y="3.69" width="24" height="1.23" fill="#fff" />
          <rect y="6.15" width="24" height="1.23" fill="#fff" />
          <rect y="8.62" width="24" height="1.23" fill="#fff" />
          <rect y="11.08" width="24" height="1.23" fill="#fff" />
          <rect y="13.54" width="24" height="1.23" fill="#fff" />
          <rect width="10" height="8.6" fill="#3C3B6E" />
        </FlagFrame>
      );
    case 'MX':
      return (
        <FlagFrame className={className} title="México">
          <rect width="8" height="16" fill="#006847" />
          <rect x="8" width="8" height="16" fill="#fff" />
          <rect x="16" width="8" height="16" fill="#CE1126" />
          <circle cx="12" cy="8" r="1.6" fill="#8B4513" />
        </FlagFrame>
      );
    case 'AR':
      return (
        <FlagFrame className={className} title="Argentina">
          <rect width="24" height="5.33" fill="#74ACDF" />
          <rect y="5.33" width="24" height="5.34" fill="#fff" />
          <rect y="10.67" width="24" height="5.33" fill="#74ACDF" />
          <circle cx="12" cy="8" r="1.5" fill="#F6B40E" />
        </FlagFrame>
      );
    case 'CL':
      return (
        <FlagFrame className={className} title="Chile">
          <rect width="24" height="8" fill="#fff" />
          <rect y="8" width="24" height="8" fill="#D52B1E" />
          <rect width="8" height="8" fill="#0039A6" />
          <circle cx="4" cy="4" r="1.2" fill="#fff" />
        </FlagFrame>
      );
    case 'PE':
      return (
        <FlagFrame className={className} title="Perú">
          <rect width="8" height="16" fill="#D91023" />
          <rect x="8" width="8" height="16" fill="#fff" />
          <rect x="16" width="8" height="16" fill="#D91023" />
        </FlagFrame>
      );
    case 'EC':
      return (
        <FlagFrame className={className} title="Ecuador">
          <rect width="24" height="8" fill="#FFDD00" />
          <rect y="8" width="24" height="4" fill="#034EA2" />
          <rect y="12" width="24" height="4" fill="#EF3340" />
        </FlagFrame>
      );
    case 'VE':
      return (
        <FlagFrame className={className} title="Venezuela">
          <rect width="24" height="5.33" fill="#FFCC00" />
          <rect y="5.33" width="24" height="5.34" fill="#00247D" />
          <rect y="10.67" width="24" height="5.33" fill="#CF142B" />
        </FlagFrame>
      );
    case 'PA':
      return (
        <FlagFrame className={className} title="Panamá">
          <rect width="12" height="8" fill="#fff" />
          <rect x="12" width="12" height="8" fill="#D21034" />
          <rect y="8" width="12" height="8" fill="#005293" />
          <rect x="12" y="8" width="12" height="8" fill="#fff" />
        </FlagFrame>
      );
    case 'CR':
      return (
        <FlagFrame className={className} title="Costa Rica">
          <rect width="24" height="2.67" fill="#002B7F" />
          <rect y="2.67" width="24" height="2.67" fill="#fff" />
          <rect y="5.34" width="24" height="5.32" fill="#CE1126" />
          <rect y="10.66" width="24" height="2.67" fill="#fff" />
          <rect y="13.33" width="24" height="2.67" fill="#002B7F" />
        </FlagFrame>
      );
    case 'ES':
      return (
        <FlagFrame className={className} title="España">
          <rect width="24" height="4" fill="#AA151B" />
          <rect y="4" width="24" height="8" fill="#F1BF00" />
          <rect y="12" width="24" height="4" fill="#AA151B" />
        </FlagFrame>
      );
    case 'BR':
      return (
        <FlagFrame className={className} title="Brasil">
          <rect width="24" height="16" fill="#009C3B" />
          <polygon points="12,2 22,8 12,14 2,8" fill="#FFDF00" />
          <circle cx="12" cy="8" r="3" fill="#002776" />
        </FlagFrame>
      );
    default:
      return (
        <FlagFrame className={className} title="País">
          <rect width="24" height="16" fill="#333" />
        </FlagFrame>
      );
  }
}
